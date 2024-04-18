package com.ifli.website.core.models;

import com.drew.lang.annotations.NotNull;
import com.ifli.website.core.models.services.BlogDetailsModelService;
import com.ifli.website.core.services.impl.BlogDetailsModelImpl;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.Optional;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.SlingObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.*;

@Model(adaptables = SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class GetAllBlogDetailsModel {

	private static final Logger LOGGER = LoggerFactory.getLogger(GetAllBlogDetailsModel.class);
	@OSGiService
	BlogDetailsModelService blogDetailsModelService;
	@Inject
	ResourceResolverFactory resResolverFactory;
	@SlingObject
	Resource resource;

	@Inject
	@Default(values = "")
	private String identifier;
	@Inject
	@Default(values = "")
	private String[] tags;;

	@Inject
	@Optional
	private List<String>  pagetags;

	@Inject
	@Default(values = "")
	private String count;
	@Inject
	@Default(values = "")
	private String basepagepath;

	@Inject
	@Default(values = "")
	private String specificpath;
	@Inject
	@Default(values = "")
	String pagepath;

	@Inject
	@Default(values = "")
	String blogpage;

	@Inject
	@Default(values = "")
	String blogpagepath;

	@Inject
	@Default(values = "")
	String categorypage;
	Map<String, List<Object>> dataMap=new HashMap<>();


	@PostConstruct
	protected void init(){
		try{
			LOGGER.info(" Inside Get all Blogs Deatils {}");
			LOGGER.info(" Inside Get all Blogs Deatils Identifier{}:"+identifier);
			LOGGER.info(" Inside Get all Blogs Deatils Count{}:"+count);
			LOGGER.info(" Inside Get all Blogs Deatils basepagepath{}:"+basepagepath);
			LOGGER.info(" Inside Get all Blogs Deatils pagepath{}:");
			boolean specificpaths=Boolean.parseBoolean(specificpath);
			boolean catpage=Boolean.parseBoolean(categorypage);
			LOGGER.info(" Inside Get all Blogs Deatils specificpaths{}");
			boolean blogpages=Boolean.parseBoolean(blogpage);
			LOGGER.info(" Inside Get all Blogs Deatils blogpages{}");
			List<String> tagList=new ArrayList<>();
			LOGGER.info(" Inside Get all Blogs Deatils Taglist{}");
			if(Objects.nonNull(tags)){
				LOGGER.info(" tags {}");
				boolean isEmpty = true;
				for (String tag : tags) {
					if (!tag.isEmpty()) {
						isEmpty = false;
						break;
					}
				}
				if(isEmpty==false){
					LOGGER.info("Tag List"+this.tags);
					tagList=new ArrayList<>(Arrays.asList(this.tags));
				}
			}
			LOGGER.info(" Inside Get all Page Tags{}");
			List<String> pageList=new ArrayList<>();
			if (pagetags != null && !pagetags.isEmpty()) {
				LOGGER.info(" Inside Get all Page Tags{}"+pagetags);
				pageList=pagetags;
			}
			LOGGER.info(" Inside Get all getListBlogDetails{}");
			if(Objects.nonNull(blogDetailsModelService)){
				dataMap=blogDetailsModelService.getListBlogDetails(identifier,tagList,count,basepagepath,specificpaths,pagepath,blogpages,pageList,blogpagepath,catpage,resResolverFactory);
			}else{
				LOGGER.info("Inside Objects.nonNull()");
			}
		} catch (Exception e) {
			LOGGER.error("Get all Blogs Deatils error: {}",e);
			LOGGER.info("ERROR" ,e.getMessage());
			e.printStackTrace();
			dataMap = new HashMap<>();
		}
	}

	public Map<String, List<Object>> getListBlogDetails() {
		return dataMap;
	}
}
