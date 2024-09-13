package com.ifli.website.core.services;

import org.apache.sling.api.resource.LoginException;

import java.io.IOException;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;

public interface AccessTokenGenerator {

	public String getAccessToken() throws IOException, NoSuchAlgorithmException, InvalidKeySpecException, LoginException;
}
