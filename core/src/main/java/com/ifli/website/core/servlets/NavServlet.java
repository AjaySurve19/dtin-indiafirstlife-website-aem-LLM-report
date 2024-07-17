package com.ifli.website.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.services.NavUpdateService;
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
import java.util.Objects;

@Component(service = Servlet.class,property = {
		Constants.SERVICE_DESCRIPTION+"=Nav Update API Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=/apps/ifli/nav",
		"sling.servlet.extension=json"
})
public class NavServlet extends SlingAllMethodsServlet {
	@Reference
	NavUpdateService navUpdateService;
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
		ResourceResolver resourceResolver = null;
		response.setContentType("text/plain");
		try {
			boolean navs=navUpdateService.navUpdate("/content/dam/ifliwebsite/in/en/content-fragment/fund-details","");
			if(navs==true){
				response.getWriter().println("Updated Nav");
			}else {
				response.getWriter().println("Failed to update Nav");
			}
		} catch (Exception e) {
			response.getWriter().println(e.getMessage());
		}
	}
}
