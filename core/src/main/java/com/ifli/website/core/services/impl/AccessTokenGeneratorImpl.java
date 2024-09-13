package com.ifli.website.core.services.impl;

import java.io.*;
import java.net.URLEncoder;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.services.AccessTokenGenerator;

import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = AccessTokenGenerator.class, immediate = true)
public class AccessTokenGeneratorImpl implements AccessTokenGenerator {


	public final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Override
	public String getAccessToken() throws IOException, NoSuchAlgorithmException, InvalidKeySpecException, LoginException {
		logger.debug("Access Token Called");
		String accessToken = "";
		HttpClientBuilder builder = HttpClientBuilder.create();
		RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpClient client = HttpClientBuilder.create().build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpPost post = new HttpPost("https://ims-na1.adobelogin.com/ims/token/v3");
		post.addHeader("Content-Type", "application/x-www-form-urlencoded");
		String param="grant_type="+URLEncoder.encode("client_credentials", "UTF-8")+"&client_id="+URLEncoder.encode("e8d9f0b166e84b3993b6da2c919c00d6", "UTF-8")+"&client_secret="+URLEncoder.encode("p8e-tL3fIniBO5LqaTNmuNcGG4S1YaQxrN-C", "UTF-8")+"&scope="+URLEncoder.encode("openid, AdobeID, additional_info.projectedProductContext", "UTF-8");
		post.setEntity(new StringEntity(param));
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
		JsonObject accessJson=new JsonObject();
		accessJson= (JsonObject) new JsonParser().parse(responseJsonString);
		accessToken=accessJson.get("access_token").getAsString();
		logger.debug("accessToken: "+accessToken);
		return accessToken;
	}


}