"use client";
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Check, ChevronLeft, ChevronRight } from "lucide-react"
import { pricingPlans } from "@/constants/membershiplan"

const Pricing = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" })
        }
    }

    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" })
        }
    }

    return (
        <section id="pricing" className="py-16  px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">M</span>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Membership Plans</h2>
                    </div>
                    <p className="text-gray-600">Manage your gym membership plans and pricing</p>
                </div>

                {/* Desktop Grid View */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-8">
                    {pricingPlans.map((plan) => {
                        const IconComponent = plan.icon
                        return (
                            <Card key={plan.id} className={`relative ${plan.isPopular ? "ring-2 ring-green-500" : ""}`}>
                                {plan.isPopular && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            Most Popular
                                        </span>
                                    </div>
                                )}
                                <CardHeader className="text-center pb-4">
                                    <div className="flex justify-center mb-3">
                                        <IconComponent className={`w-6 h-6 ${plan.iconColor}`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                    <p className="text-sm text-gray-600">{plan.description}</p>
                                    <div className="mt-4">
                                        <span className="text-3xl font-bold text-green-600">{plan.price}</span>
                                        <span className="text-gray-600 ml-1">{plan.period}</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, index) => (
                                            <li key={index} className="flex items-center gap-3">
                                                <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                <span className="text-sm text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="space-y-2 pt-4">
                                        <Button variant="outline" className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700">
                                            Active Plan
                                        </Button>

                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Mobile/Tablet Horizontal Carousel */}
                <div className="lg:hidden relative">
                    <div className="flex items-center justify-between mb-4">
                        <Button variant="outline" size="icon" onClick={scrollLeft} className="z-10 bg-transparent">
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={scrollRight} className="z-10 bg-transparent">
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>

                    <div
                        ref={scrollContainerRef}
                        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {pricingPlans.map((plan) => {
                            const IconComponent = plan.icon
                            return (
                                <Card key={plan.id} className={`flex-shrink-0 w-80 ${plan.isPopular ? "ring-2 ring-green-500" : ""}`}>
                                    {plan.isPopular && (
                                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                                                Most Popular
                                            </span>
                                        </div>
                                    )}
                                    <CardHeader className="text-center pb-4">
                                        <div className="flex justify-center mb-3">
                                            <IconComponent className={`w-6 h-6 ${plan.iconColor}`} />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                        <p className="text-sm text-gray-600">{plan.description}</p>
                                        <div className="mt-4">
                                            <span className="text-3xl font-bold text-green-600">{plan.price}</span>
                                            <span className="text-gray-600 ml-1">{plan.period}</span>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <ul className="space-y-3 max-h-40 overflow-y-auto">
                                            {plan.features.map((feature, index) => (
                                                <li key={index} className="flex items-center gap-3">
                                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                                                    <span className="text-sm text-gray-700">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="space-y-2 pt-4">
                                            <Button variant="outline" className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700">
                                                Active Plan
                                            </Button>

                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pricing
