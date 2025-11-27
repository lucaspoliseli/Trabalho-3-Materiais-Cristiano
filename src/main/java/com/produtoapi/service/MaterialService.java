package com.produtoapi.service;

import com.produtoapi.model.Material;
import com.produtoapi.repository.MaterialRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MaterialService {

    private final MaterialRepository repository;

    public MaterialService(MaterialRepository repository) {
        this.repository = repository;
    }

    public List<Material> listarTodos() {
        return repository.findAll();
    }

    public Material buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Material não encontrado"));
    }

    public Material salvar(Material material) {
        return repository.save(material);
    }

    public Material atualizar(Long id, Material dados) {
        Material material = buscarPorId(id);
        material.setNome(dados.getNome());
        material.setCategoria(dados.getCategoria());
        material.setUnidade(dados.getUnidade());
        material.setQuantidade(dados.getQuantidade());
        material.setEstoqueMinimo(dados.getEstoqueMinimo());
        return repository.save(material);
    }

    public void excluir(Long id) {
        repository.deleteById(id);
    }
}

