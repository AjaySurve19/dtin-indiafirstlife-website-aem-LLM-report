package com.ifli.website.core.servlets;

import com.google.gson.JsonObject;
import com.ifli.website.core.constants.IFLConstants;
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
import java.util.List;
import java.util.Objects;


@Component(service = Servlet.class,property = {
		Constants.SERVICE_DESCRIPTION+"= OSGI Factory Config",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + IFLConstants.osgiconfig_Node,
		"sling.servlet.extension=json"
})
public class OSGIFactoryTokenConfigServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	@Reference
	transient IFLTokenconfigService iflWebsiteConfigService;

	@Reference
	transient TokenApiService tokenApiService;

	transient Logger log = LoggerFactory.getLogger(this.getClass());

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) {
		response.setContentType("application/json");
		String jsonData = request.getParameter("siteidentifier");
		try {
			IFLTokenconfigService iflTokenconfigService = findConfigBySiteIdentifier(iflWebsiteConfigService.getAllConfigs(), jsonData);
			if(iflTokenconfigService!=null) {
				String apiEndpoint = iflTokenconfigService.apiEndpoint();
				log.info("apiEndpoint ",apiEndpoint);
				String apiKey = iflTokenconfigService.apiKey();
				log.info("apiKey ",apiKey);
				JsonObject jsonObject = tokenApiService.apitoken(iflTokenconfigService.siteNameIdentifier(), apiEndpoint, apiKey, iflTokenconfigService.clientID(), iflTokenconfigService.clientSecret(), iflTokenconfigService.authtype(), iflTokenconfigService.granttype(), iflTokenconfigService.authorization());
				response.getWriter().println(jsonObject);
			}
		} catch (IOException e) {
			log.error("IOException");
		}


	}
	private IFLTokenconfigService findConfigBySiteIdentifier(List<IFLTokenconfigService> configs, String siteIdentifier) {
		for (IFLTokenconfigService config : configs) {
			if(Objects.nonNull(config.siteNameIdentifier())){
			if (config.siteNameIdentifier().equals(siteIdentifier)) {
				return config;
			}}
		}
		return null; // Configuration not found
	}
}
