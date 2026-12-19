
package com.daalops.backend

import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.*
import org.springframework.web.server.ResponseStatusException
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

data class CreateCustomerRequest(
    val name: String,
    val email: String   
)

@RestController 
@RequestMapping("/api/customers")
class CustomerController {

    private val customers = ConcurrentHashMap<UUID, Customer>()

    @GetMapping
    fun getAllCustomers(): List<Customer> {
        return customers.values.toList()
    }

    @GetMapping("/{id}")
    fun getCustomer(@PathVariable id: UUID): Customer {
        return customers[id]
            ?: throw ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Customer not found"
            )
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun createCustomer(
        @RequestBody request: CreateCustomerRequest
    ): Customer {
        val customer = Customer(
            name = request.name,
            email = request.email
        )

        customers[customer.id] = customer
        return customer
    }



    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    fun deleteCustomer(@PathVariable id: UUID) {
        if (customers.remove(id) == null) {
            throw ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Customer not found"
            )
        }
    }
}
