package com.ifli.website.core.servlets;

import com.google.gson.JsonObject;
import com.ifli.website.core.services.IFLTokenconfigService;

import com.ifli.website.core.services.TokenApiService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;


@Component(service = Servlet.class,property = {
		Constants.SERVICE_DESCRIPTION+"= OSGI Factory Config",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/apps/ifli/osgiconfig",
		"sling.servlet.extension=json"
})
public class OSGIFactoryTokenConfigServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;
	private Map<String, IFLTokenconfigService> configMap;
	@Reference
	TokenApiService tokenApiService;
	private Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference(name = "IFL Token - API Configuration", cardinality = ReferenceCardinality.MULTIPLE, policy = ReferencePolicy.DYNAMIC,bind = "tokenapi")
	protected synchronized void bindOSGIFactoryConfigDemo(final IFLTokenconfigService config) {

		if (configMap == null) {
			configMap = new HashMap<>();
		}
		log.debug("Config Map:"+config.siteNameIdentifier());
		configMap.put(config.siteNameIdentifier(), config);
	}
	protected synchronized void unbindOSGIFactoryConfigDemo(final IFLTokenconfigService config) {

		configMap.remove(config.siteNameIdentifier());
	}



	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) {
		response.setContentType("application/json");
		String jsonData = request.getParameter("siteidentifier");
		try {
			IFLTokenconfigService iflTokenconfigService=configMap.get(jsonData);
			String apiEndpoint = iflTokenconfigService.apiEndpoint();
			String apiKey = iflTokenconfigService.apiKey();
			JsonObject jsonObject=tokenApiService.apitoken(iflTokenconfigService.siteNameIdentifier(),apiEndpoint,apiKey,iflTokenconfigService.clientID(),iflTokenconfigService.clientSecret(),iflTokenconfigService.authtype(),iflTokenconfigService.granttype(),iflTokenconfigService.authorization());
			response.getWriter().println(jsonObject);
//			response.getWriter().write("\n API Endpoint : "+apiEndpoint);
//			response.getWriter().write("\n APIKEY: "+apiKey);
//			response.getWriter().write("\n Client ID : "+iflTokenconfigService.clientID());
//			response.getWriter().write("\n clientSecret : "+iflTokenconfigService.clientSecret());
//			response.getWriter().write("\n authtype : "+iflTokenconfigService.authtype());
		} catch (IOException e) {
			log.error("IOException");
		}


	}

}
