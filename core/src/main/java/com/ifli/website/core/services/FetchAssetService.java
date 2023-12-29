package com.ifli.website.core.services;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import org.apache.sling.api.resource.Resource;

import java.util.List;
import java.util.Map;
public interface FetchAssetService {

	JsonArray getAssetsDetails(Resource resource, JsonArray array, int iteration);

}
