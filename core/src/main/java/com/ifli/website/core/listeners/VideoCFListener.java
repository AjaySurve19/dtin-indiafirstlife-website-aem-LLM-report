package com.ifli.website.core.listeners;

import com.day.cq.commons.SlingRepositoryException;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.UserManagementConstants;
import com.ifli.website.core.services.ResourceHelper;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.api.SlingRepository;
import org.osgi.service.component.ComponentContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Deactivate;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.observation.Event;
import javax.jcr.observation.EventIterator;
import javax.jcr.observation.EventListener;
import javax.jcr.observation.ObservationManager;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Date;
import java.util.TimeZone;

@SuppressWarnings({"AEM Rules:AEM-7","squid:S2221"})
@Component(immediate = true,service = EventListener.class)
public class VideoCFListener implements EventListener {
	private final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	SlingRepository slingRepository;

	private ObservationManager observationManager;

	@SuppressWarnings("AEM Rules:AEM-3")
	private Session session;

	@Reference
	ResourceHelper resourceHelper;

	@Activate
	protected void activate(ComponentContext context) {
		try {
			session = slingRepository.loginService(UserManagementConstants.SUB_SERVICE,null);
			observationManager = session.getWorkspace().getObservationManager();
			observationManager.addEventListener(this, Event.PROPERTY_CHANGED | Event.PROPERTY_ADDED,"/content/dam/ifliwebsite/in/en/content-fragment/youtube-videos", true, null, null, false);
		} catch (SlingRepositoryException | RepositoryException e) {
			logger.error("SlingRepositoryException OR RepositoryException Exception:" + e.getMessage());
		}catch (Exception e) {
			logger.error("Exception:" + e.getMessage());
		}
	}

	@Deactivate
	protected void deactivate(ComponentContext context) {
		try {
			if (observationManager != null) {
				observationManager.removeEventListener(this);
				logger.debug(">>>>>>>>>>>Remove Listener");
			}
		} catch (RepositoryException e) {
			logger.error("Deactivate Listener",e.getMessage()
			);
		}
	}

	@SuppressWarnings("squid:S00112")
	@Override
	public void onEvent(EventIterator eventIterator) {
		while (eventIterator.hasNext()) {
			Event event = eventIterator.nextEvent();
			int eventType = event.getType();

			if (eventType == Event.PROPERTY_CHANGED) {
				try {
					String[] videoid=event.getPath().split("/");
					if(videoid[videoid.length-1].equals("youtubeId")){
						videoDetails(event.getPath().replace("/"+videoid[videoid.length-1],""));
						logger.debug(">>>>> Property Changed = '{}'"+event.getPath().toString());
					}

				} catch (RepositoryException e) {
					throw new RuntimeException(e);
				}

			}
			if (eventType == Event.PROPERTY_ADDED) {
				try {
					logger.debug(">>>>> Property Added = '{}'"+event.getPath().toString());
				} catch (RepositoryException e) {
					throw new RuntimeException(e);
				}
			}
		}
	}

	private void videoDetails(String event){
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver=resourceHelper.getResourceResolver();
			session= resourceResolver.adaptTo(Session.class);
			Node videocf=resourceResolver.getResource(event).adaptTo(Node.class);
			if(videocf.hasProperty("youtubeId")){

				HttpClientBuilder builder = HttpClientBuilder.create();
				RequestConfig requestConfig = RequestConfig.custom().setConnectTimeout(10000).setSocketTimeout(10000).build();
				builder.setDefaultRequestConfig(requestConfig);
				HttpClient client = HttpClientBuilder.create().build();


				HttpGet get = new HttpGet("https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=" +videocf.getProperty("youtubeId").getString()+ "&key=AIzaSyDrJN2qOzXXEEU0sRJIaMuUCW2DHfJTmEM");
				get.addHeader("Content-Type", "application/json");
				HttpResponse httpResponse = client.execute(get);
				int statusCode = httpResponse.getStatusLine().getStatusCode();
				BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
				String output;
				String responseJsonString = "";
				if (statusCode != 200 && statusCode != 201) {
					// resetAuthorization on 401
					if (httpResponse.getStatusLine().getStatusCode() == 401) {
						logger.error("Instagram API call failed: {}", httpResponse.getStatusLine().getStatusCode());
					} else {
						logger.error("Instagram API call failed: {}", httpResponse.getStatusLine().getStatusCode());
					}
				} else {
					while ((output = br.readLine()) != null) {
						responseJsonString = responseJsonString + output;
					}
//                                System.out.println("ResponseString" + responseJsonString);
					JsonObject updatedResponse = new JsonParser().parse(responseJsonString).getAsJsonObject();
					JsonArray itemsvideo = updatedResponse.getAsJsonArray("items");
					videocf.setProperty("title",itemsvideo.get(0).getAsJsonObject().get("snippet").getAsJsonObject().get("localized").getAsJsonObject().get("title").getAsString());
					videocf.setProperty("description",itemsvideo.get(0).getAsJsonObject().get("snippet").getAsJsonObject().get("localized").getAsJsonObject().get("description").getAsString().replaceAll("\"","\'").split("\n")[0]);
					videocf.setProperty("thumbnailImage",itemsvideo.get(0).getAsJsonObject().get("snippet").getAsJsonObject().get("thumbnails").getAsJsonObject().get("maxres").getAsJsonObject().get("url").getAsString());
					videocf.setProperty("publishedDate",dateConversion(itemsvideo.get(0).getAsJsonObject().get("snippet").getAsJsonObject().get("publishedAt").getAsString()));
					session.save();
				}
			}
			logger.debug("Video Cf Path"+event);
		} catch (LoginException e) {
			logger.error("LoginException"+e.getMessage());
		}catch (Exception e) {
			logger.error("Exception"+e.getMessage());
		}finally {
			if (resourceResolver.isLive() && resourceResolver != null) {
				resourceResolver.close();
			}
			if(session.isLive() && session != null) {
				session.logout();
			}
		}
	}
	public String dateConversion(String date){
		// Input date string
		String inputDateStr = date;

		// Parse the input string to LocalDateTime
		LocalDateTime dateTime = LocalDateTime.parse(inputDateStr, DateTimeFormatter.ISO_DATE_TIME);

		// Format the LocalDateTime using a custom formatter
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMM yyyy");
		String formattedDate = dateTime.format(formatter);
		return formattedDate;
	}
}
