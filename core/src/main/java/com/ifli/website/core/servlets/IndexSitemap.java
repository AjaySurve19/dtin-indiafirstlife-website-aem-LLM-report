package com.ifli.website.core.servlets;

import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.PathNotFoundException;
import javax.jcr.RepositoryException;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.io.PrintWriter;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.Objects;


@Component(service = Servlet.class, property = {
		Constants.SERVICE_DESCRIPTION + "=IFL PDF Sitemap Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + IFLConstants.indexsitemap, "sling.servlet.extensions=" + "xml" })
public class IndexSitemap extends SlingAllMethodsServlet {
	@Reference
	transient  ResourceHelper resourceHelper;
	StringBuilder xmlStringBuffer;
	private transient  final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Override
	protected void doGet(SlingHttpServletRequest request,SlingHttpServletResponse response) throws ServletException, IOException {

		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Node homepage= resourceResolver.getResource("/content/ifliwebsite/in/en/jcr:content").adaptTo(Node.class);
			xmlStringBuffer = new StringBuilder();
			LocalDate currentDate = LocalDate.now();
			xmlStringBuffer.append("<sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
			NodeIterator n=homepage.getNode("sitemapindex").getNodes();
			while (n.hasNext()){
				Node node = n.nextNode();
				xmlStringBuffer.append("<sitemap>");
				xmlStringBuffer.append("<loc>").append(node.getProperty("sitemapurl").getString()).append("</loc>");
				xmlStringBuffer.append("<lastmod>").append(currentDate.atStartOfDay().toInstant(ZoneOffset.UTC)).append("</lastmod>");
				xmlStringBuffer.append("</sitemap>");

			}
			xmlStringBuffer.append("</sitemapindex>");
			PrintWriter out = response.getWriter();
			response.setContentType("application/xml");
			out.println(xmlStringBuffer);

		} catch (LoginException e) {
			logger.error("Login Exception : "+e.getMessage());
		} catch (PathNotFoundException e) {
			logger.error("PathNotFoundException  : "+e.getMessage());
		} catch (RepositoryException e) {
			logger.error("RepositoryException  : "+e.getMessage());
		} finally {
			if (Objects.nonNull(resourceResolver) && resourceResolver.isLive()){
				resourceResolver.close();
			}
		}

	}
}
