package com.produtoapi.controller;

import com.produtoapi.model.Material;
import com.produtoapi.service.MaterialService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/materiais")
public class MaterialController {

    private final MaterialService service;

    public MaterialController(MaterialService service) {
        this.service = service;
    }

    @GetMapping
    public List<Material> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Material buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Material criar(@RequestBody Material material) {
        return service.salvar(material);
    }

    @PutMapping("/{id}")
    public Material atualizar(@PathVariable Long id, @RequestBody Material material) {
        return service.atualizar(id, material);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remover(@PathVariable Long id) {
        service.excluir(id);
    }
}

