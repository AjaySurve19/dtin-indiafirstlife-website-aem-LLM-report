package com.ifli.website.core.services;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import org.apache.sling.api.resource.Resource;

import java.util.List;
import java.util.Map;
public interface ContentFragmentReaderService {
	public Map<String,Object> getAdaptedFragment(Resource resource, Map<String, Object> stringObjectMap);
	public JsonObject getFragmentData(Resource resource, JsonObject jsonObject,int iterationCount);
	public List<Map> getFragmentDataList(Resource resource, List<Map> list, int iterationCount);
	public JsonArray getFragmentDataArr(Resource resource, JsonArray jsonArray, int iterationCount);
	public Map<String,Object> getFragmentData(Resource resource, Map<String,Object> map,int iterationCount);
}
