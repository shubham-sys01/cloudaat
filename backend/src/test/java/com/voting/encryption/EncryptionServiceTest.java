package com.voting.encryption;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class EncryptionServiceTest {
    @Test
    void shouldEncryptAndDecrypt() {
        String[] keys = EncryptionService.generateKeys();
        EncryptionService service = new EncryptionService(keys[0], keys[1]);
        String encrypted = service.encrypt("10:55");
        String decrypted = service.decrypt(encrypted);
        assertEquals("10:55", decrypted);
    }
}
