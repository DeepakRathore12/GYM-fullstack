"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { mockPlans, type Member } from "@/lib/mock-data"
import { UserPlus, Mail, Phone, CreditCard, FileText } from "lucide-react"

interface AddMemberDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: (member: Omit<Member, "id">) => void
}

export function AddMemberDialog({ open, onOpenChange, onSuccess }: AddMemberDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    planId: "",
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (formData.phone && !/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }

    if (!formData.planId) {
      newErrors.planId = "Please select a plan"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const selectedPlan = mockPlans.find((p) => p.id.toString() === formData.planId)
      if (!selectedPlan) {
        throw new Error("Selected plan not found")
      }

      const joinDate = new Date()
      const planStartDate = new Date()
      const planEndDate = new Date()
      planEndDate.setDate(planEndDate.getDate() + selectedPlan.durationDays)

      const newMember: Omit<Member, "id"> = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        joinDate: joinDate.toISOString().split("T")[0],
        planName: selectedPlan.name,
        planStartDate: planStartDate.toISOString().split("T")[0],
        planEndDate: planEndDate.toISOString().split("T")[0],
        status: "active",
        notes: formData.notes,
        avatar: `/placeholder.svg?height=40&width=40&query=professional headshot ${formData.name}`,
      }

      toast({
        title: "Success!",
        description: "Member added successfully",
      })

      setFormData({
        name: "",
        email: "",
        phone: "",
        planId: "",
        notes: "",
      })

      onSuccess(newMember)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add member",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white/95 backdrop-blur-xl border-0 shadow-2xl">
        <DialogHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-900">Add New Member</DialogTitle>
          <DialogDescription className="text-gray-600 text-lg">
            Add a new member to your gym with their details and membership plan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium text-gray-700 flex items-center">
              <UserPlus className="w-4 h-4 mr-2" />
              Full Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={`h-12 rounded-xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 ${errors.name ? "ring-2 ring-red-500" : ""}`}
              placeholder="Enter member's full name"
            />
            {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`h-12 rounded-xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 ${errors.email ? "ring-2 ring-red-500" : ""}`}
              placeholder="member@example.com"
            />
            {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700 flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              Phone
            </Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={`h-12 rounded-xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 ${errors.phone ? "ring-2 ring-red-500" : ""}`}
              placeholder="+1 (555) 123-4567"
            />
            {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan" className="text-sm font-medium text-gray-700 flex items-center">
              <CreditCard className="w-4 h-4 mr-2" />
              Membership Plan *
            </Label>
            <Select value={formData.planId} onValueChange={(value) => handleChange("planId", value)}>
              <SelectTrigger
                className={`h-12 rounded-xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 ${errors.planId ? "ring-2 ring-red-500" : ""}`}
              >
                <SelectValue placeholder="Select a membership plan" />
              </SelectTrigger>
              <SelectContent>
                {mockPlans.map((plan) => (
                  <SelectItem key={plan.id} value={plan.id.toString()}>
                    <div className="flex items-center justify-between w-full">
                      <span className="font-medium">{plan.name}</span>
                      <span className="text-green-600 font-bold ml-4">${plan.price}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.planId && <p className="text-sm text-red-500 mt-1">{errors.planId}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium text-gray-700 flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Notes (Optional)
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              className="rounded-xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300"
              placeholder="Any additional notes about this member"
              rows={3}
            />
          </div>

          <DialogFooter className="gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="px-8 py-3 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-8 py-3 rounded-xl shadow-lg hover-glow"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Adding...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <UserPlus className="w-4 h-4" />
                  <span>Add Member</span>
                </div>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
