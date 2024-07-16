package com.ifli.website.core.servlets;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.jackrabbit.commons.JcrUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import com.google.gson.JsonObject;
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

@SuppressWarnings("squid:S2221")
@Component(service = Servlet.class, property ={
		Constants.SERVICE_DESCRIPTION + "=View Count Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes="+ IFLConstants.view_Node})
public class PageViewCountApi extends SlingAllMethodsServlet {
	@Reference
	transient ResourceHelper resourceHelper;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		ResourceResolver resourceResolver = null;
		Session session=null;
		response.setContentType("application/json");
			try {
				resourceResolver = resourceHelper.getResourceResolver();
				session=resourceResolver.adaptTo(Session.class);

				String viewscount=null;
				BufferedReader reader = request.getReader();
				StringBuilder requestBody = new StringBuilder();
				String line;
				while ((line = reader.readLine()) != null) {
					requestBody.append(line);
				}

				Node countroot=resourceResolver.getResource("/content/ifliwebsite/in/counts").adaptTo(Node.class);
				JsonObject jsonObject = new JsonObject();
				if (jsonObject!=null){
					jsonObject= JsonParser.parseString(requestBody.toString()).getAsJsonObject();
				}
				String path=jsonObject.get("path").getAsString();
				String page_title = path.substring(path.lastIndexOf("/")).replaceAll("/", "");
				if (page_title.equals("")) {
					String[] pageTitles = path.split("/");
					page_title = pageTitles[pageTitles.length - 1];
				}

				//String path = request.getResource().getValueMap().get("path").toString();
				if(countroot.hasNode(page_title)){
					Node currentpage=resourceResolver.getResource(countroot.getPath()+"/"+page_title).adaptTo(Node.class);
					int count= Integer.parseInt(currentpage.getProperty("viewcount").getString());
					count++;
					currentpage.setProperty("viewcount",Integer.toString(count));
					viewscount=currentpage.getProperty("viewcount").getString();
					session.save();
				}else {
					Node newnode= JcrUtils.getOrCreateByPath(countroot.getPath()+"/"+page_title, JcrConstants.NT_UNSTRUCTURED,session);
					newnode.setProperty("pagePath",path);
					newnode.setProperty("viewcount","1");
					viewscount="1";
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
				response.getWriter().println(e.getMessage());
			} catch (Exception e) {
				response.getWriter().println(e.getMessage());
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
