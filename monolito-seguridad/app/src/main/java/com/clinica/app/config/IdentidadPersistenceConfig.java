package com.clinica.app.config;

import jakarta.persistence.EntityManagerFactory;
import org.flywaydb.core.Flyway;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.JpaVendorAdapter;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;

import javax.sql.DataSource;
import java.util.HashMap;
import java.util.Map;

/**
 * DataSource, EntityManagerFactory y TransactionManager dedicados a la base `identidad`
 * (credenciales y sesiones), físicamente separada de `perfil`. Las migraciones Flyway
 * corren aquí antes de que Hibernate valide el esquema.
 */
@Configuration
@EnableJpaRepositories(
        basePackages = "com.clinica.identidad.repository",
        entityManagerFactoryRef = "identidadEntityManagerFactory",
        transactionManagerRef = "identidadTransactionManager"
)
public class IdentidadPersistenceConfig {

    @Bean
    @ConfigurationProperties("app.datasource.identidad")
    public DataSourceProperties identidadDataSourceProperties() {
        return new DataSourceProperties();
    }

    @Bean
    @Qualifier("identidadDataSource")
    public DataSource identidadDataSource(@Qualifier("identidadDataSourceProperties") DataSourceProperties props) {
        return props.initializeDataSourceBuilder().build();
    }

    @Bean(initMethod = "migrate")
    public Flyway identidadFlyway(@Qualifier("identidadDataSource") DataSource dataSource,
                                   @Value("${app.flyway.identidad-location:filesystem:db/identidad/migrations}") String location) {
        return Flyway.configure()
                .dataSource(dataSource)
                .locations(location)
                .baselineOnMigrate(true)
                .load();
    }

    @Bean
    @DependsOn("identidadFlyway")
    public LocalContainerEntityManagerFactoryBean identidadEntityManagerFactory(
            @Qualifier("identidadDataSource") DataSource dataSource) {

        JpaVendorAdapter vendorAdapter = new HibernateJpaVendorAdapter();
        Map<String, Object> jpaProperties = new HashMap<>();
        jpaProperties.put("hibernate.hbm2ddl.auto", "validate");
        jpaProperties.put("hibernate.jdbc.time_zone", "UTC");

        LocalContainerEntityManagerFactoryBean emf = new LocalContainerEntityManagerFactoryBean();
        emf.setDataSource(dataSource);
        emf.setPackagesToScan("com.clinica.identidad.entity");
        emf.setJpaVendorAdapter(vendorAdapter);
        emf.setPersistenceUnitName("identidad");
        emf.setJpaPropertyMap(jpaProperties);
        return emf;
    }

    @Bean
    public PlatformTransactionManager identidadTransactionManager(
            @Qualifier("identidadEntityManagerFactory") EntityManagerFactory entityManagerFactory) {
        return new JpaTransactionManager(entityManagerFactory);
    }
}
