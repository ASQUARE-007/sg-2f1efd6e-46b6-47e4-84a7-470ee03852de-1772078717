import React, { useState } from "react";
import Head from "next/head";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, CheckCircle2, Upload, User, Clock, FileCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function VerificationPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    website: "",
    specialties: "",
    description: "",
    termsAccepted: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <>
      <Head>
        <title>{t("verification.title")} - FindomCheck</title>
        <meta name="description" content={t("verification.description")} />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="py-16">
          <div className="container max-w-6xl">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-6">
                <Shield className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                {t("verification.title")}
              </h1>
              <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
                {t("verification.subtitle")}
              </p>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("verification.description")}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Requirements Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      {t("verification.requirements")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        {t("verification.req1")}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        {t("verification.req2")}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        {t("verification.req3")}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        {t("verification.req4")}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Process Steps */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      {t("verification.process.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{t("verification.process.step1")}</h4>
                        <p className="text-xs text-muted-foreground">{t("verification.process.step1Desc")}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{t("verification.process.step2")}</h4>
                        <p className="text-xs text-muted-foreground">{t("verification.process.step2Desc")}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{t("verification.process.step3")}</h4>
                        <p className="text-xs text-muted-foreground">{t("verification.process.step3Desc")}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Application Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      {t("verification.form.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Basic Information */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.name")}</label>
                          <Input
                            type="text"
                            placeholder={t("verification.form.namePlaceholder")}
                            value={formData.fullName}
                            onChange={(e) => handleInputChange("fullName", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.username")}</label>
                          <Input
                            type="text"
                            placeholder={t("verification.form.usernamePlaceholder")}
                            value={formData.username}
                            onChange={(e) => handleInputChange("username", e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.email")}</label>
                          <Input
                            type="email"
                            placeholder={t("verification.form.emailPlaceholder")}
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.website")}</label>
                          <Input
                            type="url"
                            placeholder={t("verification.form.websitePlaceholder")}
                            value={formData.website}
                            onChange={(e) => handleInputChange("website", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("verification.form.specialties")}</label>
                        <Input
                          type="text"
                          placeholder={t("verification.form.specialtiesPlaceholder")}
                          value={formData.specialties}
                          onChange={(e) => handleInputChange("specialties", e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("verification.form.description")}</label>
                        <Textarea
                          placeholder={t("verification.form.descriptionPlaceholder")}
                          value={formData.description}
                          onChange={(e) => handleInputChange("description", e.target.value)}
                          rows={4}
                          required
                        />
                      </div>

                      {/* File Uploads */}
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.idUpload")}</label>
                          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground mb-1">{t("verification.form.idUploadDesc")}</p>
                            <Button variant="outline" size="sm" type="button">
                              <Upload className="h-4 w-4 mr-2" />
                              Upload ID
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.selfieUpload")}</label>
                          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground mb-1">{t("verification.form.selfieUploadDesc")}</p>
                            <Button variant="outline" size="sm" type="button">
                              <Upload className="h-4 w-4 mr-2" />
                              Upload Selfie
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* File Upload */}
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">{t("verification.form.selfieUpload")}</label>
                          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h4 className="font-semibold text-lg mb-2">Verificatie Selfie</h4>
                            <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
                              {t("verification.form.selfieUploadDesc")}
                            </p>
                            <div className="bg-muted/50 rounded-lg p-4 mb-4 max-w-md mx-auto">
                              <p className="text-xs text-muted-foreground mb-2">
                                <strong>Voorbeeld:</strong>
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Neem een selfie waarbij je duidelijk zichtbaar bent en houd een papiertje vast met "FindomCheck" erop geschreven. Zorg ervoor dat zowel je gezicht als het papiertje goed leesbaar zijn.
                              </p>
                            </div>
                            <Button variant="outline" size="lg" type="button" className="gap-2">
                              <Upload className="h-5 w-5" />
                              Upload Selfie met FindomCheck
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Terms and Submit */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="terms"
                            checked={formData.termsAccepted}
                            onCheckedChange={(checked) => handleInputChange("termsAccepted", checked as boolean)}
                          />
                          <label htmlFor="terms" className="text-sm text-muted-foreground">
                            {t("verification.form.terms")}
                          </label>
                        </div>

                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full gap-2"
                          disabled={!formData.termsAccepted}
                        >
                          <FileCheck className="h-5 w-5" />
                          {t("verification.form.submit")}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
