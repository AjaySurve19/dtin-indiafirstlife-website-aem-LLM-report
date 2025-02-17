package com.ifli.website.core.services.impl;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.services.NavConfigurationService;
import com.ifli.website.core.services.NavUpdateService;
import org.apache.http.HttpResponse;
import org.apache.http.client.ClientProtocolException;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.UnsupportedEncodingException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.DecimalFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeFormatter;
import java.util.*;

@SuppressWarnings({"squid:S2221","squid:S1854"})
@Component(service = NavUpdateService.class, immediate = true)
public class NavUpdateImpl implements NavUpdateService {

	@Reference
	NavConfigurationService navConfigurationService;

	@Reference
	ResourceResolverFactory resourceResolverFactory;

	private final Logger logger = LoggerFactory.getLogger(NavUpdateImpl.class);
	@Override
	public boolean navUpdate(String resourcePath, String category) {

		logger.debug("Nav Update API Response");
		logger.info("Nav Update API Response");
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {

			List < Object > objectList = new ArrayList < > ();
			Map < String, Object > map = new HashMap < > ();
			map.put(ResourceResolverFactory.SUBSERVICE, UserManagementConstants.SUB_SERVICE);

			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			session = resourceResolver.adaptTo(Session.class);
			logger.info("navdetails Method call");
			String navdetails = navdetails();
			JsonObject navdecrypt=JsonParser.parseString(navdetails).getAsJsonObject();
			JsonObject navobj = JsonParser.parseString(decrypt(navdecrypt.get("data").getAsString())).getAsJsonObject();
			JsonArray navjson = new JsonArray();
			if(navobj.getAsJsonArray("getFundNavDetails")!=null){
				navjson=navobj.getAsJsonArray("getFundNavDetails");
			}else if(navobj.getAsJsonArray("data")!=null){
				navjson=navobj.getAsJsonArray("data");
			}

			if(navjson.size() > 0){
				for (JsonElement element: navjson) {
					contentFragmentUpdate(session, element, "nav");
				}
				logger.info("navdetails Updated Done");
			}
			logger.info("navreturn Method call:");
			String navreturns=navreturn();
			JsonObject navReturnsObj = JsonParser.parseString(navreturns).getAsJsonObject();
			JsonObject jsonObj = JsonParser.parseString(decrypt(navReturnsObj.get("data").getAsString())).getAsJsonObject();
			JsonArray navreturnsjson = new JsonArray();
			if(jsonObj.getAsJsonArray("getFundNavDetails")!=null){
				navreturnsjson = navobj.getAsJsonArray("getFundNavDetails");
			}else if(navobj.getAsJsonArray("data")!=null){
				navreturnsjson = navobj.getAsJsonArray("data");
			}

			logger.info("navreturnsjson json created:",navreturnsjson.size());
			if(navreturnsjson.size() > 0){
				for (JsonElement element: navreturnsjson) {
					logger.info("element {}",element.getAsString());
					contentFragmentUpdate(session, element, "navreturns");
				}
				logger.info("navreturn Updated Done");
			}

			return true;
		} catch (LoginException e) {
			logger.error("LoginException",e.getStackTrace());
		} catch (Exception e) {
			logger.error("NavUpdate RuntimeException {}", e.getStackTrace());
			throw new RuntimeException(e);
		} finally {
			if (resourceResolver != null) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return false;
	}

	public void contentFragmentUpdate(Session session, JsonElement navjson, String nav) {
		logger.info("Inside CF Update Method");
		JsonObject jsonObject = navjson.getAsJsonObject();
		JsonObject cleanedJsonObject = new JsonObject();
		for (String key: jsonObject.keySet()) {
			String cleanedKey = key.trim().replaceAll("\\s+", "");
			JsonElement value = jsonObject.get(key);
			cleanedJsonObject.add(cleanedKey, value);
		}

		QueryManager queryManager = null;
		try {
			queryManager = session.getWorkspace().getQueryManager();

			StringBuffer stringBuffer = new StringBuffer();

			if (nav.equals("nav")) {
				stringBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/dam/ifliwebsite/in/en/content-fragment/fund-details]) and s.[fundcode]='" + cleanedJsonObject.get("unitVirtualFund").getAsString() + "'");
			}else if(nav.equals("navreturns")) {
				stringBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([/content/dam/ifliwebsite/in/en/content-fragment/fund-details]) and s.[fundcode]='" + cleanedJsonObject.get("fundcode").getAsString() +"'");
			}
			logger.debug("Fund Update QUERY {}", stringBuffer);
			logger.info("Fund Update QUERY {}", stringBuffer);
			Query query = queryManager.createQuery(stringBuffer.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				boolean returnsflag=false;
				Node node = nodeIterator.nextNode();
				if (nav.equals("nav")) {
					node.setProperty("fundnav", cleanedJsonObject.get("unitBarePrice").getAsString());
					LocalDate date = LocalDate.parse(cleanedJsonObject.get("effectiveDate").getAsString());

					// Define a formatter to format the date
					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMMM yyyy", Locale.ENGLISH);

					// Format the date using the defined formatter
					String formattedDate = date.format(formatter);
					node.setProperty("asOfDate", formattedDate);
					logger.info("Update Date", formattedDate);
					session.save();
				}
				if(nav.equals("navreturns")){
//					if(cleanedJsonObject.get("calcperiod").getAsString().equals("5 Years Ago")){
//						node.setProperty("numberOfYearsRetur","5 Years");
//					}else {
//						LocalDate startDate = LocalDate.parse(cleanedJsonObject.get("calcstartdate").getAsString());
//						LocalDate endDate = LocalDate.parse(cleanedJsonObject.get("maxnavdate").getAsString());
//						Period period = Period.between(startDate, endDate);
//						String years="";
//						String months="";
//						if (period.getYears() > 0) {
//							years=period.getYears() + " year";
//							if (period.getYears() > 1) {
//								years+=("s");
//							}
//							years+=", ";
//						}
//
//						if (period.getMonths() > 0) {
//							months=period.getMonths() + " month";
//							if (period.getMonths() > 1) {
//								months+="s";
//							}
//						}
//						node.setProperty("numberOfYearsRetur",years +" "+months);
//					}
//					node.setProperty("returnsPercentage", cleanedJsonObject.get("irr").getAsString());
					node.setProperty("returnsPercentage","");
					session.save();
					node.setProperty("numberOfYearsRetur","");
					session.save();

					node.setProperty("irrTenYears",cleanedJsonObject.has("irrTenYears") ?  RoundToTwoDigits(cleanedJsonObject.get("irrTenYears").getAsString()):"0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrTenYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrTenYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Ten Years Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrSevenYears",cleanedJsonObject.has("irrSevenYears") ? RoundToTwoDigits(cleanedJsonObject.get("irrSevenYears").getAsString()) : "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrSevenYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrSevenYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Ten Years Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrFiveYears",cleanedJsonObject.has("irrFiveYears") ? RoundToTwoDigits(cleanedJsonObject.get("irrFiveYears").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrFiveYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrFiveYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Five Years Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrThreeYears",cleanedJsonObject.has("irrThreeYears") ? RoundToTwoDigits(cleanedJsonObject.get("irrThreeYears").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrThreeYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrThreeYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Three Years Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrTwoYears",cleanedJsonObject.has("irrTwoYears") ? RoundToTwoDigits(cleanedJsonObject.get("irrTwoYears").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrTwoYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrTwoYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Two Years Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrOneYears",cleanedJsonObject.has("irrOneYears") ? RoundToTwoDigits(cleanedJsonObject.get("irrOneYears").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrOneYears").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrOneYears").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","One Year Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrSixMonths",cleanedJsonObject.has("irrSixMonths") ? RoundToTwoDigits(cleanedJsonObject.get("irrSixMonths").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrSixMonths").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrSixMonths").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Six Months Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrThreeMonths",cleanedJsonObject.has("irrThreeMonths") ? RoundToTwoDigits(cleanedJsonObject.get("irrThreeMonths").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrThreeMonths").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrThreeMonths").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","Three Months Returns");
							returnsflag=true;
							session.save();
						}
					}
					node.setProperty("irrOneMonth",cleanedJsonObject.has("irrOneMonth") ? RoundToTwoDigits(cleanedJsonObject.get("irrOneMonth").getAsString()): "0");
					session.save();
					if(returnsflag==false){
						if(!node.getProperty("irrOneMonth").getString().equals("0")){
							node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrOneMonth").getAsString()));
							session.save();
							node.setProperty("numberOfYearsRetur","One Month Returns");
							returnsflag=true;
							session.save();
						}
					}
				}
				node.setProperty("irrInception",cleanedJsonObject.has("irrInception") ? RoundToTwoDigits(cleanedJsonObject.get("irrInception").getAsString()):"0");
				session.save();
				if(returnsflag==false){
					if(!node.getProperty("irrInception").getString().equals("0")){
						node.setProperty("returnsPercentage",RoundToTwoDigits(cleanedJsonObject.get("irrInception").getAsString()));
						session.save();
						node.setProperty("numberOfYearsRetur","Since Inception");
						returnsflag=true;
						session.save();
					}
				}
			}
		} catch (RepositoryException e) {
			logger.error("RepositoryException", e.getMessage());
		}catch (Exception e){
			logger.error("Exception", e.getMessage());
		}
	}
	public String navdetails() {
		try {
			logger.info("Inside navdetails method:");
			HttpClientBuilder builder = HttpClientBuilder.create();
			RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpClient client = HttpClientBuilder.create().build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpPost post = new HttpPost(navConfigurationService.getNavauthUrl());
			post.addHeader("Content-Type", "application/x-www-form-urlencoded");
			post.addHeader("Authorization", navConfigurationService.getNavauthHeader());
			String param = "grant_type=" + URLEncoder.encode(navConfigurationService.getNavGrant_type(), "UTF-8");
			logger.info("Inside navdetails method:");
			post.setEntity(new StringEntity(param));
			HttpResponse httpResponse = client.execute(post);
			logger.info("Inside navdetails Request:"+post);
			int statusCode = httpResponse.getStatusLine().getStatusCode();
			BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
			String output;
			String responseJsonString = "";
			logger.info("Status Code "+statusCode);
			if (statusCode != 200 && statusCode != 201) {
				if (httpResponse.getStatusLine().getStatusCode() == 401) {
					logger.debug("Authorization Failed");
					logger.info("Authorization Failed");
				} else {
					logger.info("Authorization Success");
					//throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
				}
			}

			while ((output = br.readLine()) != null) {
				responseJsonString = responseJsonString + output;
			}
			logger.info("Access Token api:" + JsonParser.parseString(responseJsonString).getAsJsonObject());
			JsonObject accessapi = JsonParser.parseString(responseJsonString).getAsJsonObject();
			logger.debug("Access Token:" + accessapi);
			logger.info("Access Token:" + accessapi);;
			HttpPost navpost = new HttpPost(navConfigurationService.getNavDetailsApiUrl());
			navpost.addHeader("Content-Type", "application/json");
			navpost.addHeader("Authorization", "Bearer " + accessapi.get("access_token").getAsString());
			JsonObject jsonObject = new JsonObject();
			LocalDate currentDate = LocalDate.now();
			LocalDate previousDate = currentDate.minusDays(1);
			// Define the desired date format
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMdd");

			// Format the current date using the defined formatter
			String formattedDate = previousDate.format(formatter);
			jsonObject.addProperty("effectiveDate", formattedDate);
			logger.info("Effective Date Request :"+jsonObject.toString());
			String jsonString = "{\"data\":\""+encrypt(jsonObject.toString())+"\"}";
			navpost.setEntity(new StringEntity(jsonString));
			HttpResponse navresp = client.execute(navpost);
			int navstatusCode = navresp.getStatusLine().getStatusCode();
			BufferedReader navbr = new BufferedReader(new InputStreamReader((navresp.getEntity().getContent())));
			String navoutput;
			String navresponseJsonString = "";

			if (navstatusCode != 200 && navstatusCode != 201) {
				if (navresp.getStatusLine().getStatusCode() == 401) {
					logger.debug("Authorization Failed");
				} else {
					//throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
				}
			}

			while ((navoutput = navbr.readLine()) != null) {
				navresponseJsonString = navresponseJsonString + navoutput;
			}


			logger.debug("Nav Details::{}"+navresponseJsonString);
			logger.info("Nav Details::{}"+navresponseJsonString);
			return navresponseJsonString;
		} catch (UnsupportedEncodingException e) {
			logger.error("navdetails UnsupportedEncodingException {}", e.getStackTrace());
		} catch (ClientProtocolException e) {
			logger.error("navdetails ClientProtocolException {}", e.getStackTrace());
		} catch (IOException e) {
			logger.error("navdetails IOException {}", e.getStackTrace());
		} catch (Exception e) {
			logger.error("navdetails RuntimeException {}", e.getStackTrace());
			throw new RuntimeException(e);
		}
		return  "";
	}

	public  String navreturn(){
		try {
			HttpClientBuilder builder = HttpClientBuilder.create();
			RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpClient client = HttpClientBuilder.create().build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpPost post = new HttpPost(navConfigurationService.getNavReturnsauthUrl());
			post.addHeader("Content-Type", "application/x-www-form-urlencoded");
			post.addHeader("Authorization", navConfigurationService.getNavReturnsauthHeader());
			String param = "grant_type=" + URLEncoder.encode(navConfigurationService.getNavGrant_type(), "UTF-8");

			post.setEntity(new StringEntity(param));
			HttpResponse httpResponse = client.execute(post);
			int statusCode = httpResponse.getStatusLine().getStatusCode();
			BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
			String output;
			String responseJsonString = "";

			if (statusCode != 200 && statusCode != 201) {
				if (httpResponse.getStatusLine().getStatusCode() == 401) {
					logger.debug("Authorization Failed");
				} else {
					//throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
				}
			}

			while ((output = br.readLine()) != null) {
				responseJsonString = responseJsonString + output;
			}

			JsonObject accessapi = JsonParser.parseString(responseJsonString).getAsJsonObject();
			logger.debug("Access Token:" + accessapi);
			logger.info("Access Token:" + accessapi);
			HttpGet navpost = new HttpGet(navConfigurationService.getNavReturnsApiUrl());
			navpost.addHeader("Content-Type", "application/json");
			navpost.addHeader("Authorization", "Bearer " + accessapi.get("access_token").getAsString());
			navpost.addHeader("EncryptedIsFalse", "true");
			HttpResponse navresp = client.execute(navpost);
			int navstatusCode = navresp.getStatusLine().getStatusCode();
			BufferedReader navbr = new BufferedReader(new InputStreamReader((navresp.getEntity().getContent())));
			String navoutput;
			String navresponseJsonString = "";

			if (navstatusCode != 200 && navstatusCode != 201) {
				if (navresp.getStatusLine().getStatusCode() == 401) {
					logger.debug("Authorization Failed");
				} else {
					//throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
				}
			}

			while ((navoutput = navbr.readLine()) != null) {
				navresponseJsonString = navresponseJsonString + navoutput;
			}


			logger.debug("Nav Returns Details:{}"+navresponseJsonString);
			logger.info("Nav Returns Details:{} "+navresponseJsonString);
			return navresponseJsonString;
		} catch (UnsupportedEncodingException e) {
			logger.error("UnsupportedEncodingException"+e.getMessage());
		} catch (ClientProtocolException e) {
			logger.error("ClientProtocolException"+e.getMessage());
		} catch (IOException e) {
			logger.error("IOException"+e.getMessage());
		}
		return "";
	}

	public  String RoundToTwoDigits(String irr){
		double number = Double.parseDouble(irr);

		// Create a DecimalFormat object with the pattern "#.##" to round to two decimal places
		DecimalFormat df = new DecimalFormat("#.##");

		// Use the format() method to format the number
		String roundedNumber = df.format(number);
		return roundedNumber;
	}
	private static final String KEY = "tokentokentokentokentokentokenwe"; // 32 bytes for AES-256
	private static final String IV = "encryptionIntVec"; // 16 bytes for AES

	@SuppressWarnings("squid:S5542")
	public static String encrypt(String str) throws Exception {
		SecretKeySpec secretKey = new SecretKeySpec(KEY.getBytes(StandardCharsets.UTF_8), "AES");
		IvParameterSpec ivParams = new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8),0,16);

		Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
		cipher.init(Cipher.ENCRYPT_MODE, secretKey, ivParams);

		byte[] encrypted = cipher.doFinal(str.getBytes(StandardCharsets.UTF_8));
		return Base64.getEncoder().encodeToString(encrypted);
	}

	@SuppressWarnings("squid:S5542")
	public static String decrypt(String str) throws Exception {
		SecretKeySpec secretKey = new SecretKeySpec(KEY.getBytes(StandardCharsets.UTF_8), "AES");
		IvParameterSpec ivParams = new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8),0,16);

		Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
		cipher.init(Cipher.DECRYPT_MODE, secretKey, ivParams);

		byte[] decrypted = cipher.doFinal(Base64.getDecoder().decode(str));
		return new String(decrypted, StandardCharsets.UTF_8);
	}
}