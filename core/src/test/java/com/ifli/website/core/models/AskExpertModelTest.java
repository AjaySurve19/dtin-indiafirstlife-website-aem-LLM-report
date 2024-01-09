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
public class AskExpertModelTest {
    private final AemContext aemContext=new AemContext();

    AskExpertModel askExpertModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(AskExpertModel.class);
        aemContext.load().json("/com/ifli/website/core/models/AskExpertModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/askexpertdata");
        askExpertModel=resource.adaptTo(AskExpertModel.class);
    }

    @Test
    void getDescriptionTest() {
        String actual = askExpertModel.getDescription();
        Assert.assertEquals("description", actual);
    }

    @Test
    void getAskexpertimgTest() {
        String actual = askExpertModel.getAskexpertimg();
        Assert.assertEquals("askexpertimg", actual);
    }

    @Test
    void getAskexperttitleTest() {
        String actual = askExpertModel.getAskexperttitle();
        Assert.assertEquals("Ask an Expert", actual);
    }

    @Test
    void getAskexpertdescriptionTest() {
        String actual = askExpertModel.getAskexpertdescription();
        Assert.assertEquals("Please let us know the following details so that we can arrange a call with the expert, rest assured, we will connect you with one as soon as possible.", actual);
    }

    @Test
    void getGenderlabelTest() {
        String actual = askExpertModel.getGenderlabel();
        Assert.assertEquals("What’s your gender?", actual);
    }

    @Test
    void getNamelabelTest() {
        String actual = askExpertModel.getNamelabel();
        Assert.assertEquals("Name", actual);
    }

    @Test
    void getNameplaceholderTest() {
        String actual = askExpertModel.getNameplaceholder();
        Assert.assertEquals("Your Name", actual);
    }

    @Test
    void getPhonelabelTest() {
        String actual = askExpertModel.getPhonelabel();
        Assert.assertEquals("Mobile", actual);
    }

    @Test
    void getPhoneplaceholderTest() {
        String actual = askExpertModel.getPhoneplaceholder();
        Assert.assertEquals("+91 9999999999", actual);
    }

    @Test
    void getBlueaskbtnTest() {
        String actual = askExpertModel.getBlueaskbtn();
        Assert.assertEquals("Get a call back", actual);
    }

    @Test
    void getWhiteaskbtnTest() {
        String actual = askExpertModel.getWhiteaskbtn();
        Assert.assertEquals("Book a time slot", actual);
    }


    @Test
    void getGenderOptionsTest() {
        Map<String, Object> newMap = askExpertModel.getGenderOptions();
        junit.framework.Assert.assertTrue(newMap.containsKey("genderOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("genderOptionsList");
        String[] genderimg = new String[]{"genderimg1", "genderimg2"};
        String[] gendertext = new String[]{"Male", "Female"};
        String[] gendercheck = new String[]{"on", "off"};


        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(genderimg[i], (String) objectMap.get("genderimg"));
            Assert.assertEquals(gendertext[i], (String) objectMap.get("gendertext"));
            Assert.assertEquals(gendercheck[i], (String) objectMap.get("gendercheck"));
        }
    }
}
