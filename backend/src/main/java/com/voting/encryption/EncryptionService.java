package com.voting.encryption;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Cipher;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;

@Service
public class EncryptionService {
    private final PublicKey publicKey;
    private final PrivateKey privateKey;

    public EncryptionService(@Value("${app.rsa.public-key}") String publicKeyPem,
                             @Value("${app.rsa.private-key}") String privateKeyPem) {
        try {
            if (publicKeyPem == null || publicKeyPem.isBlank() || privateKeyPem == null || privateKeyPem.isBlank()) {
                String[] generated = generateKeys();
                this.publicKey = decodePublic(generated[0]);
                this.privateKey = decodePrivate(generated[1]);
            } else {
                this.publicKey = decodePublic(publicKeyPem);
                this.privateKey = decodePrivate(privateKeyPem);
            }
        } catch (Exception e) {
            throw new IllegalStateException("RSA key load failed", e);
        }
    }

    public String encrypt(String plainText) {
        try {
            Cipher cipher = Cipher.getInstance("RSA");
            cipher.init(Cipher.ENCRYPT_MODE, publicKey);
            return Base64.getEncoder().encodeToString(cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException("Encryption failed", e);
        }
    }

    public String decrypt(String encryptedText) {
        try {
            Cipher cipher = Cipher.getInstance("RSA");
            cipher.init(Cipher.DECRYPT_MODE, privateKey);
            byte[] decoded = Base64.getDecoder().decode(encryptedText);
            return new String(cipher.doFinal(decoded), StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new IllegalStateException("Decryption failed", e);
        }
    }

    private PublicKey decodePublic(String data) throws Exception {
        byte[] key = Base64.getDecoder().decode(data);
        return KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(key));
    }

    private PrivateKey decodePrivate(String data) throws Exception {
        byte[] key = Base64.getDecoder().decode(data);
        return KeyFactory.getInstance("RSA").generatePrivate(new PKCS8EncodedKeySpec(key));
    }

    public static String[] generateKeys() {
        try {
            KeyPairGenerator generator = KeyPairGenerator.getInstance("RSA");
            generator.initialize(2048);
            KeyPair keyPair = generator.generateKeyPair();
            return new String[]{
                    Base64.getEncoder().encodeToString(keyPair.getPublic().getEncoded()),
                    Base64.getEncoder().encodeToString(keyPair.getPrivate().getEncoded())
            };
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
