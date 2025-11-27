const API_BASE_URL = 'http://localhost:8080';

const pageConfig = {
    material: {
        endpoint: `${API_BASE_URL}/materiais`,
        columns: [
            { label: 'ID', key: 'id' },
            { label: 'Nome', key: 'nome' },
            { label: 'Categoria', key: 'categoria' },
            { label: 'Unidade', key: 'unidade' },
            { label: 'Qtd.', key: 'quantidade' },
            { label: 'Estoque mín.', key: 'estoqueMinimo' }
        ],
        toPayload: data => ({
            nome: data.get('nome') || null,
            categoria: data.get('categoria') || null,
            unidade: data.get('unidade') || null,
            quantidade: numberOrNull(data.get('quantidade')),
            estoqueMinimo: numberOrNull(data.get('estoqueMinimo'))
        }),
        fillForm(form, item) {
            form.nome.value = item.nome || '';
            form.categoria.value = item.categoria || '';
            form.unidade.value = item.unidade || '';
            form.quantidade.value = item.quantidade ?? '';
            form.estoqueMinimo.value = item.estoqueMinimo ?? '';
        }
    }
};

class CrudPage {
    constructor(config) {
        this.config = config;
        this.form = document.querySelector('[data-form]');
        this.feedback = document.querySelector('[data-feedback]');
        this.tableBody = document.querySelector('[data-table-body]');
        this.total = document.querySelector('[data-total]');
        this.idInput = this.form.querySelector('[name="id"]');
        this.bindActions();
        this.refreshList();
    }

    bindActions() {
        document.querySelectorAll('[data-action]').forEach(button => {
            const action = button.dataset.action;
            if (typeof this[action] === 'function') {
                button.addEventListener('click', () => this[action]());
            }
        });
    }

    getPayload() {
        const data = new FormData(this.form);
        return this.config.toPayload(data);
    }

    setFeedback(message, type = 'info') {
        if (this.feedback) {
            this.feedback.textContent = message;
            this.feedback.style.color = ({
                success: '#0f9d58',
                danger: '#d93025',
                info: '#5f6368'
            })[type] || '#5f6368';
        }
    }

    async refreshList() {
        try {
            const response = await fetch(this.config.endpoint);
            if (!response.ok) throw new Error('Erro ao buscar registros');
            const data = await response.json();
            this.renderTable(data);
            if (this.total) {
                this.total.textContent = `${data.length} registros`;
            }
            this.setFeedback('Lista atualizada com sucesso.', 'success');
        } catch (error) {
            console.error(error);
            this.setFeedback('Não foi possível carregar os dados.', 'danger');
        }
    }

    renderTable(data) {
        if (!this.tableBody) return;
        this.tableBody.innerHTML = '';
        data.forEach(item => {
            const tr = document.createElement('tr');
            this.config.columns.forEach(column => {
                const td = document.createElement('td');
                const value = item[column.key];
                td.textContent = column.format ? column.format(value, item) : (value ?? '—');
                tr.appendChild(td);
            });
            const actionsTd = document.createElement('td');
            const btn = document.createElement('button');
            btn.textContent = 'Editar';
            btn.classList.add('table__action');
            btn.addEventListener('click', () => this.loadItem(item.id));
            actionsTd.appendChild(btn);
            tr.appendChild(actionsTd);
            this.tableBody.appendChild(tr);
        });
    }

    async create() {
        try {
            const payload = this.getPayload();
            const response = await fetch(this.config.endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error('Erro ao cadastrar');
            this.clear();
            await this.refreshList();
            this.setFeedback('Registro cadastrado com sucesso!', 'success');
        } catch (error) {
            console.error(error);
            this.setFeedback('Falha ao cadastrar. Verifique os campos.', 'danger');
        }
    }

    async update() {
        const id = this.idInput.value;
        if (!id) {
            this.setFeedback('Informe o ID para atualizar.', 'danger');
            return;
        }
        try {
            const payload = this.getPayload();
            const response = await fetch(`${this.config.endpoint}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error('Erro ao atualizar');
            await this.refreshList();
            this.setFeedback('Registro atualizado!', 'success');
        } catch (error) {
            console.error(error);
            this.setFeedback('Falha na atualização.', 'danger');
        }
    }

    async delete() {
        const id = this.idInput.value;
        if (!id) {
            this.setFeedback('Informe o ID para excluir.', 'danger');
            return;
        }
        if (!confirm('Deseja realmente excluir este registro?')) return;
        try {
            const response = await fetch(`${this.config.endpoint}/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Erro ao excluir');
            this.clear();
            await this.refreshList();
            this.setFeedback('Registro excluído.', 'success');
        } catch (error) {
            console.error(error);
            this.setFeedback('Não foi possível excluir.', 'danger');
        }
    }

    async search() {
        const id = this.idInput.value;
        if (!id) {
            this.setFeedback('Informe o ID para buscar.', 'danger');
            return;
        }
        await this.loadItem(id);
    }

    async loadItem(id) {
        try {
            const response = await fetch(`${this.config.endpoint}/${id}`);
            if (!response.ok) throw new Error('Registro não encontrado');
            const item = await response.json();
            this.populate(item);
            this.setFeedback(`Registro #${id} carregado.`, 'success');
        } catch (error) {
            console.error(error);
            this.setFeedback('Registro não encontrado.', 'danger');
        }
    }

    populate(item) {
        if (!this.form) return;
        this.idInput.value = item.id ?? '';
        this.config.fillForm(this.form, item);
    }

    clear() {
        this.form.reset();
        this.idInput.value = '';
        this.setFeedback('Formulário limpo.', 'info');
    }
}

function numberOrNull(value) {
    if (value === null || value === undefined || value === '') return null;
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
}

document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page && pageConfig[page]) {
        new CrudPage(pageConfig[page]);
    }
});
