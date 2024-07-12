package com.ifli.website.core.servlets;

import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.services.CsvService;
import org.apache.commons.io.FilenameUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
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
import java.io.InputStream;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

@Component(service = Servlet.class, property = {
		Constants.SERVICE_DESCRIPTION + "= AsianPaints Revamp CSV Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + IFLConstants.csv_Node,
		"sling.servlet.extension=json"
})
public class CsvServlet extends SlingAllMethodsServlet {
	private static final long serialVersionUID = 1L;
	private transient Logger logger = LoggerFactory.getLogger(this.getClass());
	@Reference
	transient CsvService csvService;
	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		response.setContentType("text/html");
		//int selectorsLength = request.getRequestPathInfo().getSelectors().length;
		//if (selectorsLength == 3 && request.getRequestPathInfo().getSelectors()[0].equals("master")){
			//String csvOperation = request.getRequestPathInfo().getSelectors()[1];
			String csvName ="branch";
			boolean status;

					InputStream csvInputStream = request.getRequestParameter("mastercsv").getInputStream();
					String fileName = request.getRequestParameter("mastercsv").getFileName();
					String configName=request.getRequestParameter("configName").getString();
					String fileExtension = FilenameUtils.getExtension(fileName);
					char separator = request.getParameter("separator").charAt(0);
					char quote = request.getParameter("quote").charAt(0);
					char escape = request.getParameter("escape").charAt(0);
					String cfmodel=request.getRequestParameter("cf_model").getString();
					String folderpath=request.getRequestParameter("cf_folderpath").getString();
					String selector = request.getRequestPathInfo().getSelectors()[0];
					int line = 0;
					boolean strictQuotes = false;
					boolean ignoreLeadingWhiteSpace = true;
					boolean keepCR = false;
					logger.debug(separator+"====="+quote+"====="+escape);
					if (Objects.nonNull(csvInputStream) && fileExtension.equals("csv")) {
						Map<String, Object> separationConfigMap = new LinkedHashMap<>();
						separationConfigMap.put("csvName", csvName);
						separationConfigMap.put("csvInputStream", csvInputStream);
						separationConfigMap.put("separator", separator);
						separationConfigMap.put("quote", quote);
						separationConfigMap.put("escape", escape);
						separationConfigMap.put("line", line);
						separationConfigMap.put("strictQuotes", strictQuotes);
						separationConfigMap.put("ignoreLeadingWhiteSpace", ignoreLeadingWhiteSpace);
						separationConfigMap.put("keepCR", keepCR);
						separationConfigMap.put("configName",configName);
						separationConfigMap.put("cf_model",cfmodel);
						separationConfigMap.put("cf_folderpath",folderpath);
						separationConfigMap.put("fragment-name",request.getRequestParameter("fragment-name").getString());
//						separationConfigMap.put("fragment-name",request.getRequestParameter("fragment-name").getString());
						switch (selector) {
							case "fragmentCreation":
								status = csvService.contentFragmentCreation(separationConfigMap);
								response.getWriter().println(status);
								break;
							case "processCSV":
								status=csvService.processCSV(separationConfigMap);
								response.getWriter().println(status);
								break;
							case  "assetsCSV":
								status=csvService.assetsCSV(separationConfigMap);
								response.getWriter().println(status);
								break;
							case  "metaCSV":
								status=csvService.metaCSV(separationConfigMap);
								response.getWriter().println(status);
								break;
							default:
								response.getWriter().println(false);
						}

					} else {
						logger.error("\nFile not Selected or file is not CSV\n");
						response.setStatus(404);
					}

		//}
	}
}
