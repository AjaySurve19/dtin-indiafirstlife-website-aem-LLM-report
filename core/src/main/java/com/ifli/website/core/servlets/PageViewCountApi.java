package com.ifli.website.core.servlets;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.apache.sling.commons.json.JSONException;
import org.apache.sling.commons.json.JSONObject;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.BufferedReader;
import java.io.IOException;
import java.util.Objects;

@Component(service = Servlet.class, property ={
		Constants.SERVICE_DESCRIPTION + "=View Count Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=/apps/pages/viewcount"})
public class PageViewCountApi extends SlingAllMethodsServlet {
	@Reference
	ResourceHelper resourceHelper;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		ResourceResolver resourceResolver = null;
		Session session=null;
		response.setContentType("application/json");
			try {
				String viewscount=null;
				BufferedReader reader = request.getReader();
				StringBuilder requestBody = new StringBuilder();
				String line;
				while ((line = reader.readLine()) != null) {
					requestBody.append(line);
				}


				JSONObject jsonObject = new JSONObject(requestBody.toString());

				String path=jsonObject.getString("path").toString();
				//String path = request.getResource().getValueMap().get("path").toString();
				resourceResolver = resourceHelper.getResourceResolver();
				session=resourceResolver.adaptTo(Session.class);
				Node currentpage=resourceResolver.getResource(path).adaptTo(Node.class);

				if(	currentpage.getNode(JcrConstants.JCR_CONTENT).hasProperty("viewcount")){
					int count= Integer.parseInt(currentpage.getNode(JcrConstants.JCR_CONTENT).getProperty("viewcount").getString());
					count++;
					currentpage.getNode(JcrConstants.JCR_CONTENT).setProperty("viewcount",Integer.toString(count));
					viewscount=currentpage.getNode(JcrConstants.JCR_CONTENT).getProperty("viewcount").getString();
					session.save();
				}else {
					viewscount="1";
					currentpage.getNode(JcrConstants.JCR_CONTENT).setProperty("viewcount","1");
					session.save();
				}
				if(!Objects.isNull(viewscount)){
					JsonObject responseObj = new JsonObject();
					JsonObject count=new JsonObject();
					count.addProperty("count",viewscount);
					responseObj.add("result",count);
					response.getWriter().println(responseObj);
				}
			}catch (LoginException e) {
				response.getWriter().println(e.getMessage());
			} catch (RepositoryException e) {
				throw new RuntimeException(e);
			} catch (JSONException e) {
				throw new RuntimeException(e);
			} finally {
				if(resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
				if(session.isLive()){
					session.logout();
				}
			}
	}
}
