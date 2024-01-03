package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.ArrayList;
import java.util.Map;

@ExtendWith(AemContextExtension.class)
public class ClaimBannerFormModelTest {

    private final AemContext aemContext=new AemContext();

    ClaimBannerFormModel claimBannerFormModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(ClaimBannerFormModel.class);
        aemContext.load().json("/com/ifli/website/core/models/ClaimBannerFormModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/claimbannerform");
        claimBannerFormModel=resource.adaptTo(ClaimBannerFormModel.class);
    }

    @Test
    void getLifeassuredTest() {
        String actual = claimBannerFormModel.getLifeassured();
        Assert.assertEquals("Life Assured", actual);
    }

    @Test
    void getLifeAssuredOptionsTest() {
        Map<String, Object> newMap = claimBannerFormModel.getLifeAssuredOptions();
        Assert.assertTrue(newMap.containsKey("lifeAssuredOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("lifeAssuredOptionsList");
        String[] key = new String[]{"Individual", "Group"};
        String[] type = new String[]{"Individual", "Group"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(key[i], (String) objectMap.get("key"));
            Assert.assertEquals(type[i], (String) objectMap.get("type"));
        }
    }

    @Test
    void getMasterpolicyTest() {
        String actual = claimBannerFormModel.getMasterpolicy();
        Assert.assertEquals("Master Policy Number", actual);
    }

    @Test
    void getMasterpolicyplaceholderTest() {
        String actual = claimBannerFormModel.getMasterpolicyplaceholder();
        Assert.assertEquals("Master Policy Number", actual);
    }

    @Test
    void getTrackbasistitleTest() {
        String actual = claimBannerFormModel.getTrackbasistitle();
        Assert.assertEquals("Track Basis*", actual);
    }

    @Test
    void getDefaultextTest() {
        String actual = claimBannerFormModel.getDefaultext();
        Assert.assertEquals("Track Basis*", actual);
    }

    @Test
    void getTrackBasisOptionsTest() {
        Map<String, Object> newMap = claimBannerFormModel.getTrackBasisOptions();
        Assert.assertTrue(newMap.containsKey("trackBasisOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("trackBasisOptionsList");
        String[] trackhead = new String[]{"Policy Numbers", "Notification Numbers", "Claim Numbers"};
        String[] trackkey = new String[]{"policyNumber", "notificationNumber", "claimNumber"};
        String[] datatype = new String[]{"Policy Number", "Notification Number", "Claim Number"};
        String[] trackbasistype = new String[]{"individual", "individual-group", "individual-group"};


        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(trackhead[i], (String) objectMap.get("trackhead"));
            Assert.assertEquals(trackkey[i], (String) objectMap.get("trackkey"));
            Assert.assertEquals(datatype[i], (String) objectMap.get("datatype"));
            Assert.assertEquals(trackbasistype[i], (String) objectMap.get("trackbasistype"));
        }
    }

    @Test
    void getTrackbasisnumberTest() {
        String actual = claimBannerFormModel.getTrackbasisnumber();
        Assert.assertEquals("Track basis number *", actual);
    }

    @Test
    void getTrackbasisnumberplaceholdersTest() {
        String actual = claimBannerFormModel.getTrackbasisnumberplaceholders();
        Assert.assertEquals("Something", actual);
    }
    @Test
    void getDobTest() {
        String actual = claimBannerFormModel.getDob();
        Assert.assertEquals("Date of Birth of Life assured", actual);
    }
    @Test
    void getCtatlinkTest() {
        String actual = claimBannerFormModel.getCtatlink();
        Assert.assertEquals("/content/ifliwebsite/in/en/claims/track-claim/track-claim-journey", actual);
    }
    @Test
    void getCtatextTest() {
        String actual = claimBannerFormModel.getCtatext();
        Assert.assertEquals("Continue", actual);
    }
    @Test
    void getPretitleTest() {
        String actual = claimBannerFormModel.getPretitle();
        Assert.assertEquals("Need help? Upload Document Tutorial", actual);
    }
    @Test
    void getDescTest() {
        String actual = claimBannerFormModel.getDesc();
        Assert.assertEquals("View all documents to upload", actual);
    }
    @Test
    void getDesclinkTest() {
        String actual = claimBannerFormModel.getDesclink();
        Assert.assertEquals("/content/ifliwebsite/in/en", actual);
    }
}
