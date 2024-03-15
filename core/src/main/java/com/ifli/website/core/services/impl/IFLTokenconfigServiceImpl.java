package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.IFLTokenconfigService;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

@Designate(ocd = IFLTokenconfigServiceImpl.Config.class,factory = true)
@Component(service = IFLTokenconfigService.class, immediate = true)
public class IFLTokenconfigServiceImpl implements  IFLTokenconfigService{

	private Map<String, String> configMap;
	String apiKey;
	String siteNameIdentifier;
	String apiEndpoint;
	String  granttype ;
	String clientID;
	String clientSecret;
	String authtype;
	String authorization;

	@ObjectClassDefinition(name = "IFL Token - API Configuration",description = "IFL API token Configuration")
	public @interface Config {

		@AttributeDefinition(name="API Key", description="Sample API key for connecting to third party", type=AttributeType.STRING)
		String apiKey() default "XYZ";

		@AttributeDefinition(name="Identifier", description="API Identifier", type=AttributeType.STRING)
		String siteNameIdentifier() default "demosite";

		@AttributeDefinition(name="Endpoint URL", description="Sample Endpoint URL for connecting to third party", type=AttributeType.STRING)
		String apiEndpoint() default "http://xyz.com";

		@AttributeDefinition(name="Grant Type for API", description="Grant Type for API", type=AttributeType.STRING)
		String granttype() default "client_credentials";

		@AttributeDefinition(name="ClientID for API", description="ClientID for API", type=AttributeType.STRING)
		String clientID()  default "clientID";

		@AttributeDefinition(name="Client Secret for API", description="clientSecret for API", type=AttributeType.STRING)
		String clientSecret() default "clientSecret";

		@AttributeDefinition(name="Auth Type for API", description="Auth Type for API", type=AttributeType.STRING)
		String authtype();

		@AttributeDefinition(name="Authorization", description="Client Secret + ClientID", type=AttributeType.STRING)
		String authorization();
	}

	@Activate
	public void activate(IFLTokenconfigServiceImpl.Config config) {
		this.apiKey=config.apiKey();
		this.apiEndpoint=config.apiEndpoint();
		this.siteNameIdentifier=config.siteNameIdentifier();
		this.granttype=config.granttype();
		this.clientID=config.clientID();
		this.clientSecret=config.clientSecret();
		this.authtype=config.authtype();
		this.authorization=config.authorization();
	}

	@Override
	public String apiKey() {
		return apiKey;
	}

	@Override
	public String siteNameIdentifier() {
		return siteNameIdentifier;
	}

	@Override
	public String apiEndpoint() {
		return apiEndpoint;
	}

	@Override
	public  String granttype(){
		return  granttype;
	}

	@Override
	public String clientID() {
		return clientID;
	}

	@Override
	public String clientSecret() {
		return clientSecret;
	}

	@Override
	public String authtype() {
		return authtype;
	}

	@Override
	public String authorization() {
		return authorization;
	}
}
