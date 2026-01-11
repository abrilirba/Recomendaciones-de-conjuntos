"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { OnboardingStep1 } from "@/components/onboarding/step-1"
import { OnboardingStep2 } from "@/components/onboarding/step-2"
import { OnboardingStep3 } from "@/components/onboarding/step-3"
import { OnboardingStep4 } from "@/components/onboarding/step-4"
import { Progress } from "@/components/ui/progress"
import { Sparkles } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { saveOnboardingData } from "@/lib/db/profile-actions"
import { useToast } from "@/hooks/use-toast"

export default function OnboardingPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    gender: "",
    age: "",
    skinTone: "",
    hairColor: "",
    eyeColor: "",
    bodyType: "",
    stylePreferences: [] as string[],
    occasions: [] as string[],
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const handleNext = async (data: Partial<typeof formData>) => {
    setFormData({ ...formData, ...data })

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      if (!user) {
        toast({
          title: "Error",
          description: "No se encontró el usuario",
          variant: "destructive",
        })
        return
      }

      setIsLoading(true)
      const result = await saveOnboardingData(user.id, { ...formData, ...data })

      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        })
        setIsLoading(false)
        return
      }

      toast({
        title: "¡Perfil completado!",
        description: "Tu perfil ha sido configurado exitosamente",
      })

      router.push("/dashboard")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-semibold">StyleMatch</span>
          </div>

          {/* Progress */}
          <div className="mb-8 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Paso {currentStep} de {totalSteps}
              </span>
              <span className="text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} />
          </div>

          {/* Steps */}
          {currentStep === 1 && <OnboardingStep1 data={formData} onNext={handleNext} />}
          {currentStep === 2 && <OnboardingStep2 data={formData} onNext={handleNext} onBack={handleBack} />}
          {currentStep === 3 && <OnboardingStep3 data={formData} onNext={handleNext} onBack={handleBack} />}
          {currentStep === 4 && <OnboardingStep4 data={formData} onNext={handleNext} onBack={handleBack} />}
        </div>
      </div>
    </div>
  )
}
