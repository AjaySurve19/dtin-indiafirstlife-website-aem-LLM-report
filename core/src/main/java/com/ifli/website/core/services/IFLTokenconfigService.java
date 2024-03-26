package com.ifli.website.core.services;

import java.util.List;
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
	public List<IFLTokenconfigService> getAllConfigs();

	public IFLTokenconfigService get(String identifier);
}
