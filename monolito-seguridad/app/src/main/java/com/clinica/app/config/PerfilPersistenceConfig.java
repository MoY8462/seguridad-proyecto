package com.clinica.app.config;

import jakarta.persistence.EntityManagerFactory;
import org.flywaydb.core.Flyway;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;
import org.springframework.boot.autoconfigure.jdbc.DataSourceProperties;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.orm.hibernate5.SpringBeanContainer;
import org.springframework.orm.jpa.JpaTransactionManager;
import org.springframework.orm.jpa.JpaVendorAdapter;
import org.springframework.orm.jpa.LocalContainerEntityManagerFactoryBean;
import org.springframework.orm.jpa.vendor.HibernateJpaVendorAdapter;
import org.springframework.transaction.PlatformTransactionManager;

import javax.sql.DataSource;
import java.util.HashMap;
import java.util.Map;

/**
 * DataSource, EntityManagerFactory y TransactionManager dedicados a la base `perfil`
 * (datos de rol y salud), físicamente separada de `identidad`. Registra el
 * SpringBeanContainer de Hibernate para que {@code EncryptedStringConverter}
 * (un @Component de :core) reciba sus dependencias vía Spring en lugar de `new`.
 */
@Configuration
@EnableJpaRepositories(
        basePackages = "com.clinica.perfil.repository",
        entityManagerFactoryRef = "perfilEntityManagerFactory",
        transactionManagerRef = "perfilTransactionManager"
)
public class PerfilPersistenceConfig {

    @Bean
    @ConfigurationProperties("app.datasource.perfil")
    public DataSourceProperties perfilDataSourceProperties() {
        return new DataSourceProperties();
    }

    @Bean
    @Qualifier("perfilDataSource")
    public DataSource perfilDataSource(@Qualifier("perfilDataSourceProperties") DataSourceProperties props) {
        return props.initializeDataSourceBuilder().build();
    }

    @Bean(initMethod = "migrate")
    public Flyway perfilFlyway(@Qualifier("perfilDataSource") DataSource dataSource,
                                @Value("${app.flyway.perfil-location:filesystem:db/perfil/migrations}") String location) {
        return Flyway.configure()
                .dataSource(dataSource)
                .locations(location)
                .baselineOnMigrate(true)
                .load();
    }

    @Bean
    @DependsOn("perfilFlyway")
    public LocalContainerEntityManagerFactoryBean perfilEntityManagerFactory(
            @Qualifier("perfilDataSource") DataSource dataSource,
            ConfigurableListableBeanFactory beanFactory) {

        JpaVendorAdapter vendorAdapter = new HibernateJpaVendorAdapter();
        Map<String, Object> jpaProperties = new HashMap<>();
        jpaProperties.put("hibernate.hbm2ddl.auto", "validate");
        jpaProperties.put("hibernate.jdbc.time_zone", "UTC");
        // Permite que EncryptedStringConverter (@Component en :core) sea gestionado por Spring.
        jpaProperties.put("hibernate.resource.beans.container", new SpringBeanContainer(beanFactory));

        LocalContainerEntityManagerFactoryBean emf = new LocalContainerEntityManagerFactoryBean();
        emf.setDataSource(dataSource);
        emf.setPackagesToScan("com.clinica.perfil.entity", "com.clinica.core.crypto");
        emf.setJpaVendorAdapter(vendorAdapter);
        emf.setPersistenceUnitName("perfil");
        emf.setJpaPropertyMap(jpaProperties);
        return emf;
    }

    @Bean
    public PlatformTransactionManager perfilTransactionManager(
            @Qualifier("perfilEntityManagerFactory") EntityManagerFactory entityManagerFactory) {
        return new JpaTransactionManager(entityManagerFactory);
    }
}
