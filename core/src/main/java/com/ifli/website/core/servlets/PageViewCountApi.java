package com.ifli.website.core.servlets;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.IFLConstants;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;

import com.ifli.website.core.services.AccessTokenGenerator;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.security.KeyManagementException;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Date;

@SuppressWarnings("squid:S2221")
@Component(service = Servlet.class, property ={
		Constants.SERVICE_DESCRIPTION + "=View Count Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes="+ IFLConstants.view_Node})
public class PageViewCountApi extends SlingAllMethodsServlet {

	public final Logger logger = LoggerFactory.getLogger(PageViewCountApi.class);

	public String accessToken = "";

	public final static String apiUrl = "https://analytics.adobe.io/api/indiaf0/reports";
	public final static String apiKey = "e8d9f0b166e84b3993b6da2c919c00d6";

	@Reference
	AccessTokenGenerator accessTokenGenerator;


	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		String startDate ="2024-08-13T00:00:00.000";
		LocalDateTime now = LocalDateTime.now();

		// Define the desired format
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");

		// Format the current date and time
		String endDate = now.format(formatter);
		BufferedReader reader = request.getReader();
		StringBuilder requestBody = new StringBuilder();
		String line;
		while ((line = reader.readLine()) != null) {
			requestBody.append(line);
		}

		JsonObject jsonObject = new JsonObject();
		if (jsonObject!=null){
			jsonObject= JsonParser.parseString(requestBody.toString()).getAsJsonObject();
		}
		String path=jsonObject.get("path").getAsString();
		String searchQuery = path.replace("/content/ifliwebsite/in/en/","https:\\/\\/www.indiafirstlife.com\\/").replace("/","\\/");
		if(startDate.length() > 1  && endDate.length() > 1 && searchQuery.length() > 1){
			try {
				if(searchQuery.length() > 100){
					searchQuery=searchQuery.substring(0,99);
				}
				displayResponse(response,startDate,endDate,searchQuery);
			} catch (Exception e) {
				logger.error("Exception in analysis api call ::"+e.getMessage());
			}
		}else{
			response.getWriter().println("{\"message\":\"Some parameter or value is missing\",\"status\":false}");
		}

	}
	public void displayResponse(SlingHttpServletResponse response, String startDate, String endDate, String searchQuery) throws IOException, NoSuchAlgorithmException, KeyManagementException {
		response.setContentType("application/json");
		JsonObject responseObject;

			try {
				accessToken = accessTokenGenerator.getAccessToken();
				responseObject = analyticsReportAPICall(accessToken,startDate,endDate,searchQuery);
				response.getWriter().println(getResponse(responseObject));
			} catch (NoSuchAlgorithmException e) {
				response.getWriter().println("{\"message\":\""+e.getMessage()+"\",\"status\":false}");
			} catch (LoginException e) {
				throw new RuntimeException(e);
			} catch (InvalidKeySpecException e) {
				throw new RuntimeException(e);
			}

	}

	public JsonObject getResponse(JsonObject jsonObject){
		JsonObject responseObject = new JsonObject();
		JsonObject count = new JsonObject();
		try {
			count.addProperty("count",jsonObject.get("rows").getAsJsonArray().get(0).getAsJsonObject().get("data").getAsJsonArray().get(0).getAsDouble());
			count.addProperty("status",true);
		}catch (Exception e){
			responseObject.addProperty("status",false);
		}
		responseObject.add("result",count);
		return responseObject;
	}

	public JsonObject analyticsReportAPICall(String accessToken,String startDate,String endDate,String searchQuery) throws IOException, NoSuchAlgorithmException, KeyManagementException {

		JsonObject responseObject = new JsonObject();
		HttpClientBuilder builder = HttpClientBuilder.create();
		RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpClient client = HttpClientBuilder.create().build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpPost post = new HttpPost(apiUrl);
		String requestBody = "{\"rsid\":\"indiafirstlifeinsuranceprod\",\"globalFilters\":[{\"type\":\"dateRange\",\"dateRange\":\"2024-04-13T00:00:00.000"+ "/" + endDate + "\",\"dateRangeId\":\"thisMonth\"}],\"metricContainer\":{\"metrics\":[{\n" +
				"                \"columnId\": \"0\",\n" +
				"                \"id\": \"metrics/pageviews\",\n" +
				"                \"sort\": \"desc\"\n" +
				"            },\n" +
				"            {\n" +
				"                \"columnId\": \"1\",\n" +
				"                \"id\": \"metrics/visits\"\n" +
				"            },\n" +
				"            {\n" +
				"                \"columnId\": \"2\",\n" +
				"                \"id\": \"metrics/visitors\"\n" +
				"            }]},\"dimension\":\"variables/prop2\",\"search\":{\"clause\":\"( CONTAINS '" + searchQuery + "' )\"}}";
		post.addHeader("Content-Type", "application/json");
		post.setHeader("x-api-key", apiKey);
		post.addHeader("Authorization","Bearer "+accessToken);
		StringEntity stringEntity = new StringEntity(requestBody, ContentType.APPLICATION_JSON);
		post.setEntity(stringEntity);
		HttpResponse httpResponse = client.execute(post);
		int statusCode = httpResponse.getStatusLine().getStatusCode();
		BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
		String output;
		String responseJsonString = "";
		logger.debug("statusCode"+statusCode);
		if (statusCode != 200 && statusCode != 201) {
			if (httpResponse.getStatusLine().getStatusCode() == 401) {
				logger.debug("Authorization Failed");
			} else {
				while ((output = br.readLine()) != null) {
					responseJsonString = responseJsonString + output;
				}
				logger.debug("Failure Response: "+responseJsonString);
				//throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
			}
		}

		while ((output = br.readLine()) != null) {
			responseJsonString = responseJsonString + output;
		}

		responseObject= JsonParser.parseString(responseJsonString).getAsJsonObject();

		return responseObject;
	}

}
