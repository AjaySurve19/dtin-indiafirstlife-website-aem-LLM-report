package com.ifli.website.core.models.services;

import java.util.List;
import java.util.Map;

public interface TreasureContentModelService {
    Map<String, List<Object>> treasureContentList(String path, boolean isCategory,boolean byNameAsc,boolean byNameDesc,String count);
}
