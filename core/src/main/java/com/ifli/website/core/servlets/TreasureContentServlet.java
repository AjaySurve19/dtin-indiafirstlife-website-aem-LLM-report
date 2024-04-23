package com.ifli.website.core.servlets;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.ifli.website.core.constants.IFLConstants;
import com.ifli.website.core.models.services.TreasureContentModelService;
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
import java.util.List;
import java.util.Map;

@Component(service = Servlet.class,property = {
        Constants.SERVICE_DESCRIPTION+"= Treasure Content API Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + IFLConstants.treasureContent_Node,
        "sling.servlet.extension=json"
})
public class TreasureContentServlet extends SlingAllMethodsServlet {
    private static final long serialVersionUID = 1L;
    private transient Logger logger = LoggerFactory.getLogger(this.getClass());
    private static final String DATA="data";
    private static final String PATH="path";
    private static final String IS_CATEGORY="isCategory";
    private static final String IS_NAME_ASC="isNameAscending";
    private static final String IS_NAME_DESC="isNameDescending";
    @Reference
    transient TreasureContentModelService treasureContentModelService;
    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
        response.setContentType("application/json");
        String jsonData=request.getParameter(DATA);
        JsonObject dataJson=new JsonObject();
        if (jsonData!=null && !jsonData.isEmpty()){
            dataJson= JsonParser.parseString(jsonData).getAsJsonObject();
        }
        dataJson=dataJson.get(DATA).getAsJsonObject();
        String path=dataJson.get(PATH).getAsString();
        boolean isCategory=dataJson.get(IS_CATEGORY).getAsBoolean();
        boolean isNameAsc=dataJson.has(IS_NAME_ASC) ? dataJson.get(IS_NAME_ASC).getAsBoolean() : false;
        boolean isNameDesc=dataJson.has(IS_NAME_DESC) ? dataJson.get(IS_NAME_DESC).getAsBoolean() : false;
        String count=dataJson.get("count").getAsString();
        Map<String, List<Object>> finalMap=treasureContentModelService.treasureContentList(path,isCategory,isNameAsc,isNameDesc,count);
        response.getWriter().println(convertMapToJson(finalMap));
    }
    @SuppressWarnings("squid:S2221")
    public JsonObject convertMapToJson(Map<String, List<Object>> finalMap) {
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            // Convert the map to JSON
            String json = objectMapper.writeValueAsString(finalMap);
            return JsonParser.parseString(json).getAsJsonObject();
        } catch (Exception e) {
           logger.error("Exception",e.getMessage()); // Handle the exception according to your needs
            return null;
        }
    }
}
