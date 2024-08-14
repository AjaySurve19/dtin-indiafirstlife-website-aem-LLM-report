package com.ifli.website.core.services.impl;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.services.NavUpdateService;
import com.ifli.website.core.services.TokenApiService;
import org.apache.http.HttpResponse;
import org.apache.http.client.ClientProtocolException;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;

@Component(service = TokenApiService.class, immediate = true)
public class TokenApiImpl implements TokenApiService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Override
	public JsonObject apitoken(String identifier,String apiEndpoint, String apiKey, String clientID, String clientSecret, String authtype,String granttype,String authorization) {

		JsonObject accessapi=new JsonObject();
		try{
		HttpClientBuilder builder = HttpClientBuilder.create();
		RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpClient client = HttpClientBuilder.create().build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpPost post = new HttpPost(apiEndpoint);
		post.addHeader("Content-Type", "application/x-www-form-urlencoded");
			String param="";
		if(identifier.equals("WebsiteToken")){
			//post.setEntity(new StringEntity("client_id"+URLEncoder.encode(clientID,"UTF-8")));
			//post.setEntity(new StringEntity("client_secret"+URLEncoder.encode(clientSecret,"UTF-8")));
			param="grant_type="+URLEncoder.encode(granttype, "UTF-8")+"&client_id="+URLEncoder.encode(clientID, "UTF-8")+"&client_secret="+URLEncoder.encode(clientSecret, "UTF-8")+"&username="+URLEncoder.encode(clientID, "UTF-8")+"&password="+URLEncoder.encode(clientSecret, "UTF-8");
			if (authorization!=null){
				post.addHeader("Authorization",authorization);
			}else {
				post.addHeader("Authorization","Basic ZmY4MmZkYzM5ZDRhNGEzNmEzMTY4M2FiNWY2MGFlZGY6WVdJeU9XRTNZak10WkdGallTMDBNbU0zTFdJeU0yTXRZakE1Tm1WbVptWmhaamhs");
			}
		}else {
			post.addHeader("Authorization",authorization);
			param = "grant_type=" + URLEncoder.encode(granttype, "UTF-8");
			logger.info("Into Authorization Header :"+authorization+" grant_type"+granttype);
		}

		post.setEntity(new StringEntity(param));
		HttpResponse httpResponse = client.execute(post);
		int statusCode = httpResponse.getStatusLine().getStatusCode();
		BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
		String output;
		String responseJsonString = "";
		logger.info("statusCode"+statusCode);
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
		logger.info("Success responseJsonString"+responseJsonString);
		accessapi = JsonParser.parseString(responseJsonString).getAsJsonObject();
		} catch (UnsupportedEncodingException e) {
			logger.error("UnsupportedEncodingException"+e.getMessage());
		} catch (ClientProtocolException e) {
			logger.error("ClientProtocolException"+e.getMessage());
		} catch (IOException e) {
			logger.error("IOException"+e.getMessage());
		}catch (Exception e){
			logger.error("Exception"+e.getMessage());
		}
		return accessapi;
	}
}
