package com.laptopsales;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class Services {
	
	    @Autowired
	    private LaptopInterface repo;

	    public List<Model> getAll() {
	        return repo.findAll();
	    }

	    public Model save(Model laptop) {
	        return repo.save(laptop);
	    }

	    public Model update(Long id, Model laptop) {
	        Model existing = repo.findById(id).orElseThrow();
	        existing.setBrand(laptop.getBrand());
	        existing.setModel(laptop.getModel());
	        existing.setPrice(laptop.getPrice());
	        return repo.save(existing);
	    }

	    public void delete(Long id) {
	        repo.deleteById(id);
	    }
}

