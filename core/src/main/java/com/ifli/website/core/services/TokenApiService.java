package com.ifli.website.core.services;

import com.google.gson.JsonObject;

public interface TokenApiService {
	JsonObject apitoken(String identifier,String apiEndpoint,String apiKey,String clientID,String clientSecret,String authtype,String granttype,String authorization);
}
