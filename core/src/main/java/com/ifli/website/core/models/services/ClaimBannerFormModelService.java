package com.ifli.website.core.models.services;

import java.util.Map;

public interface ClaimBannerFormModelService {

    String getLifeassured();
    String getMasterpolicy();
    String getMasterpolicyplaceholder();
    String getTrackbasistitle();
    String getDefaultext();
    String getTrackbasisnumber();
    String getTrackbasisnumberplaceholders();
    String getDob();
    String getCtatlink();
    String getCtatext();
    String getPretitle();
    String getDesc();
    String getDesclink();

    Map<String, Object> getLifeAssuredOptions();

    Map<String, Object> getTrackBasisOptions();
}
