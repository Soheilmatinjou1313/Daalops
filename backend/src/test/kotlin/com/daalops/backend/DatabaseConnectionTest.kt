package com.daalops.backend

import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.jdbc.core.JdbcTemplate
import kotlin.test.assertEquals

@SpringBootTest
class DatabaseConnectionTest {

    @Autowired
    lateinit var jdbcTemplate: JdbcTemplate

    @Test
    fun databaseConnection() {
        val result = jdbcTemplate.queryForObject(
            "SELECT current_database()",
            String::class.java
        )

        assertEquals("daalops", result)
    }
}