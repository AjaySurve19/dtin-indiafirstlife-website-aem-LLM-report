package com.ifli.website.core.models;

import com.ifli.website.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.*;

@SuppressWarnings("squid:S2221")
@Model(adaptables = { SlingHttpServletRequest.class }, resourceType = "", defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class GroupList {

	Logger logger = LoggerFactory.getLogger(this.getClass());
	@RequestAttribute
	public String resourcePath;

	@Self
	private SlingHttpServletRequest request;

	@RequestAttribute
	public String propertyname;


	@Inject
	List<Map> cflist;

	Map<String, List<Object>> dataMap=new HashMap<>();

	@PostConstruct
	protected void init(){
		try {
		Map<String, List<Object>> groupedItems = new LinkedHashMap<>();
		for (Object item : cflist) {
			Map<String, String> itemMap = (Map<String, String>) item;
			String title = itemMap.get(propertyname);
			groupedItems.putIfAbsent(title, new ArrayList<>());
			groupedItems.get(title).add(item);
		}
		dataMap=groupedItems;
		}catch (Exception e){
			logger.error("GroupList Exception",e.getMessage());
		}
	}

	public Map<String, List<Object>> getObjectList() {
		return dataMap;
	}
}
