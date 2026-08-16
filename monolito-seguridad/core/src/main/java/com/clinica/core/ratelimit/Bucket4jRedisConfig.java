package com.clinica.core.ratelimit;

import io.github.bucket4j.distributed.ExpirationAfterWriteStrategy;
import io.github.bucket4j.distributed.proxy.ProxyManager;
import io.github.bucket4j.redis.lettuce.cas.LettuceBasedProxyManager;
import io.lettuce.core.RedisClient;
import io.lettuce.core.RedisURI;
import io.lettuce.core.codec.ByteArrayCodec;
import io.lettuce.core.codec.RedisCodec;
import io.lettuce.core.codec.StringCodec;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

/**
 * Bucket4j necesita una conexión Lettuce "cruda" (no la de Spring Data Redis) para
 * el ProxyManager basado en Redis. Se configura por separado a partir de las mismas
 * propiedades spring.data.redis.*.
 */
@Configuration
@EnableConfigurationProperties(Bucket4jRedisConfig.RedisConnectionProperties.class)
public class Bucket4jRedisConfig {

    @Bean(destroyMethod = "shutdown")
    public RedisClient bucket4jRedisClient(RedisConnectionProperties props) {
        RedisURI.Builder uri = RedisURI.builder()
                .withHost(props.getHost())
                .withPort(props.getPort());
        if (props.getPassword() != null && !props.getPassword().isBlank()) {
            uri.withPassword(props.getPassword().toCharArray());
        }
        return RedisClient.create(uri.build());
    }

    /*
     * Sin destroyMethod explícito: ProxyManager no expone close()/shutdown(). La conexión
     * Lettuce subyacente se libera al apagar bucket4jRedisClient (destroyMethod = "shutdown").
     */
    @Bean
    public ProxyManager<String> bucket4jProxyManager(RedisClient bucket4jRedisClient) {
        RedisCodec<String, byte[]> codec = RedisCodec.of(StringCodec.UTF8, ByteArrayCodec.INSTANCE);
        var connection = bucket4jRedisClient.connect(codec);
        return LettuceBasedProxyManager.builderFor(connection)
                .withExpirationStrategy(
                        ExpirationAfterWriteStrategy.basedOnTimeForRefillingBucketUpToMax(Duration.ofHours(1)))
                .build();
    }

    @ConfigurationProperties(prefix = "spring.data.redis")
    public static class RedisConnectionProperties {
        private String host = "localhost";
        private int port = 6379;
        private String password;

        public String getHost() {
            return host;
        }

        public void setHost(String host) {
            this.host = host;
        }

        public int getPort() {
            return port;
        }

        public void setPort(int port) {
            this.port = port;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }
    }
}
