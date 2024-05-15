package com.ifli.website.core.services.impl;

import com.ifli.website.core.services.IFLTokenconfigService;
import org.osgi.service.component.annotations.*;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.*;

@Component(service = IFLTokenconfigService.class,immediate = true)
@Designate(ocd = IFLTokenconfigServiceImpl.Config.class,factory = true)
public class IFLTokenconfigServiceImpl implements  IFLTokenconfigService{

	String apiKey;
	String siteNameIdentifier;
	String apiEndpoint;
	String  granttype ;
	String clientID;
	String clientSecret;
	String authtype;
	String authorization;
	private List<IFLTokenconfigService> configsList;

	@ObjectClassDefinition(name = "IFL Token - API Configuration",description = "API token and domain url")
	public @interface Config {
		@AttributeDefinition(name="API Key", description="Sample API key for connecting to third party", type=AttributeType.STRING)
		String apiKey();

		@AttributeDefinition(name="Identifier", description="API Identifier", type=AttributeType.STRING)
		String siteNameIdentifier() ;

		@AttributeDefinition(name="Endpoint URL", description="Sample Endpoint URL for connecting to third party", type=AttributeType.STRING)
		String apiEndpoint();

		@AttributeDefinition(name="Grant Type for API", description="Grant Type for API", type=AttributeType.STRING)
		String granttype() ;

		@AttributeDefinition(name="ClientID for API", description="ClientID for API", type=AttributeType.STRING)
		String clientID();

		@AttributeDefinition(name="Client Secret for API", description="clientSecret for API", type=AttributeType.STRING)
		String clientSecret() ;

		@AttributeDefinition(name="Auth Type for API", description="Auth Type for API", type=AttributeType.STRING)
		String authtype();

		@AttributeDefinition(name="Authorization", description="Client Secret + ClientID", type=AttributeType.STRING)
		String authorization();
	}

	@Activate
	@Modified
	protected void activate(final Config config) {
		this.apiKey=config.apiKey();
		this.apiEndpoint=config.apiEndpoint();
		this.siteNameIdentifier=config.siteNameIdentifier();
		this.granttype=config.granttype();
		this.clientID=config.clientID();
		this.clientSecret=config.clientSecret();
		this.authtype=config.authtype();
		this.authorization=config.authorization();
	}

	@Reference(service = IFLTokenconfigService.class, cardinality = ReferenceCardinality.MULTIPLE, policy = ReferencePolicy.DYNAMIC)
	public void bindOSGiFactoryConfig(final IFLTokenconfigService config) {
		if (configsList == null){
			configsList = new ArrayList<>();
		}
		configsList.add(config);

	}

	public void unbindOSGiFactoryConfig(final IFLTokenconfigService config) {
		configsList.remove(config);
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
	public String granttype() {
		return granttype;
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

	@Override
	public List<IFLTokenconfigService> getAllConfigs(){
		return new ArrayList<>(configsList);
	}

	@SuppressWarnings("squid:S2159")
	@Override
	public IFLTokenconfigService get(String configID) {
		for (IFLTokenconfigService confFact : configsList) {
			if(confFact.siteNameIdentifier().equals(confFact))
				return confFact;
		}
		return null;
	}
}
