package com.ifli.website.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.services.FetchAssetService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Component(service = Servlet.class, property ={
		Constants.SERVICE_DESCRIPTION + "=Assets Details Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.resourceTypes="+ IFLConstants.assets_Node})
public class AssetServlet extends SlingAllMethodsServlet {
	@Reference
	transient FetchAssetService fetchAssetService;

	@Reference
	transient ResourceHelper resourceHelper;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
		ResourceResolver resourceResolver = null;
		response.setContentType("application/json");
		try {
			String path = request.getParameter("path");
			if(Objects.isNull(path)) {
				JsonObject responseObj = new JsonObject();
				responseObj.addProperty("message","Please provide path in query parameter");
				response.getWriter().println(responseObj);
				return;
			}
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(path);
			if(Objects.isNull(resource)){
				JsonObject responseObj = new JsonObject();
				responseObj.addProperty("message","Provided path doesn't exist in the repo.");
				response.getWriter().println(responseObj);
				return;
			}
			response.getWriter().println(fetchAssetService.getAssetsDetails(resource, new JsonArray(), 2));
		} catch (LoginException e) {
			response.getWriter().println(e.getMessage());
		}  catch (IOException e) {
			response.getWriter().println(e.getMessage());
		}
	}
}
