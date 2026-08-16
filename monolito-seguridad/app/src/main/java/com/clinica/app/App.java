package com.clinica.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.flyway.FlywayAutoConfiguration;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;

/**
 * Ensambla :core, :identidad y :perfil. Las auto-configuraciones de datasource/JPA/Flyway
 * "de un solo datasource" se excluyen porque la aplicación configura manualmente DOS pares
 * DataSource/EntityManagerFactory/Flyway (identidad y perfil) en {@code config/}.
 */
@SpringBootApplication(
        scanBasePackages = "com.clinica",
        exclude = {
                DataSourceAutoConfiguration.class,
                HibernateJpaAutoConfiguration.class,
                FlywayAutoConfiguration.class
        }
)
public class App {

    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}
