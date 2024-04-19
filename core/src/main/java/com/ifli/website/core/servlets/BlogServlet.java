package com.ifli.website.core.servlets;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.*;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.models.services.BlogDetailsModelService;
import com.ifli.website.core.models.services.TreasureContentModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.inject.Inject;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Component(service = Servlet.class,property = {
		Constants.SERVICE_DESCRIPTION+"= Blogs Content API Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + IFLConstants.blog_Node,
		"sling.servlet.extension=json"
})
public class BlogServlet extends SlingAllMethodsServlet {
	private static final long serialVersionUID = 1L;
	private transient Logger logger = LoggerFactory.getLogger(this.getClass());
	private static final String DATA="data";

	@Reference
	transient 	BlogDetailsModelService blogDetailsModelService;

	@Reference
	transient ResourceResolverFactory resResolverFactory;
	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
		response.setContentType("application/json");
		String jsonData=request.getParameter(DATA);
		JsonObject dataJson=new JsonObject();
		if (jsonData!=null && !jsonData.isEmpty()){
			dataJson= JsonParser.parseString(jsonData).getAsJsonObject();
		}
		dataJson=dataJson.get(DATA).getAsJsonObject();
		String identifier=dataJson.get("identifier").getAsString();

		// Convert JSON array to String array
		String[] tagList = new  String[1];
		tagList[0]="";
		String basepagepath=dataJson.get("basepagepath").getAsString();
		String count=dataJson.get("count").getAsString();
		boolean specificpath= Boolean.parseBoolean(dataJson.get("specificpath").getAsString());
		String pagepath=dataJson.get("pagepath").getAsString();
		boolean blogpage= Boolean.parseBoolean(dataJson.get("blogpage").getAsString());
		List<String>  pagetags= new ArrayList<>();
		String blogpagepath=dataJson.get("blogpagepath").getAsString();
		boolean catpage=false;
		Map<String, List<Object>> finalMap=blogDetailsModelService.getListBlogDetails(identifier, Arrays.asList(tagList),count,basepagepath,specificpath,pagepath,blogpage,pagetags,blogpagepath,catpage,resResolverFactory);
		response.getWriter().println(convertMapToJson(finalMap));
	}
	@SuppressWarnings("squid:S2221")
	public JsonObject convertMapToJson(Map<String, List<Object>> finalMap) {
		ObjectMapper objectMapper = new ObjectMapper();
		try {
			// Convert the map to JSON
			String json = objectMapper.writeValueAsString(finalMap);
			return JsonParser.parseString(json).getAsJsonObject();
		} catch (Exception e) {
			logger.error("Exception"+e.getMessage()); // Handle the exception according to your needs
			return null;
		}
	}
}
