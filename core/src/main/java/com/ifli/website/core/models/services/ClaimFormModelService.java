package com.ifli.website.core.models.services;

import java.util.Map;

public interface ClaimFormModelService {

    String getPdfFolderPath();

    Map<String, Object> getDropdownOptions();
}
