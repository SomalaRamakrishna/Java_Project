package com.laptopsales;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/laptops")
@CrossOrigin(origins="*")
public class Controller {

	    @Autowired
	    private Services service;

	    // GET
	    @GetMapping
	    public List<Model> getAll() {
	        return service.getAll();
	    }

	    // POST
	    @PostMapping
	    public Model create(@RequestBody Model laptop) {
	        return service.save(laptop);
	    }

	    // PUT (UPDATE)
	    @PutMapping("/{id}")
	    public Model update(@PathVariable Long id, @RequestBody Model laptop) {
	        return service.update(id, laptop);
	    }

	    // DELETE
	    @DeleteMapping("/{id}")
	    public void delete(@PathVariable Long id) {
	        service.delete(id);
	    }
	
}
