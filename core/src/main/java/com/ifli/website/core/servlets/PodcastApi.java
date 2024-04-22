package com.ifli.website.core.servlets;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.models.services.PodcastDetailsModelService;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Component(service = Servlet.class, property ={
		Constants.SERVICE_DESCRIPTION + "=Podcast Details Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.resourceTypes="+ IFLConstants.podcast_Node,
		"sling.servlet.extensions="+"json"})
public class PodcastApi extends SlingAllMethodsServlet {
	@Reference
	transient PodcastDetailsModelService podcastDetailsModelService;

	@Reference
	transient ResourceResolverFactory resourceResolverFactory;
	@Reference
	transient ResourceHelper resourceHelper;
	transient Logger logger = LoggerFactory.getLogger(this.getClass());
	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
		response.setContentType("application/json");
		ResourceResolver resourceResolver = null;
		try {
			String page = request.getParameter("pagepath");
			String count = request.getParameter("count");
			String identifier=request.getParameter("identifier");
			String currentpage=request.getParameter("currentPage");
			Map<String, List<Object>> podcastDetails= podcastDetailsModelService.getPodcastDetails(resourceResolverFactory,count,identifier,page,currentpage);
			if(Objects.isNull(page)) {
				JsonObject responseObj = new JsonObject();
				responseObj.addProperty("message","Please provide path in query parameter");
				response.getWriter().println(responseObj);
				return;
			}
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(page);
			if(Objects.isNull(resource)){
				JsonObject responseObj = new JsonObject();
				responseObj.addProperty("message","Provided path doesn't exist in the repo.");
				response.getWriter().println(responseObj);
				return;
			}
			JsonObject jsonResultObject=new JsonObject();
			if (!podcastDetails.isEmpty()){
				logger.debug("articleDetailsList is not empty");
				Gson gson= new Gson();
				String jsonString=gson.toJson(podcastDetails);
				JsonArray jsonArray= JsonParser.parseString(jsonString).getAsJsonObject().getAsJsonArray("podcast");
				logger.debug("resultArr - ",jsonArray.toString());
				jsonResultObject.add("result", jsonArray);
			}else{
				logger.debug("Podcast List is empty");
			}
			response.getWriter().println(jsonResultObject);
		} catch (LoginException e) {
			response.getWriter().println(e.getMessage());
		}  catch (IOException e) {
			response.getWriter().println(e.getMessage());
		}finally {
			if(resourceResolver != null) {
				resourceResolver.close();
			}
		}
	}
}
