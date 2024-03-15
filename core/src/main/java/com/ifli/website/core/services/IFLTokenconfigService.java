package com.ifli.website.core.services;

import java.util.Map;

public interface IFLTokenconfigService {
	//Map<String, String> getConfig();
	String apiKey();
	String siteNameIdentifier();
	String apiEndpoint();

	String granttype();

	String clientID();
	String clientSecret();
	String authtype();

	String authorization();

}
