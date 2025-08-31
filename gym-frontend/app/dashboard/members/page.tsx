"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Edit, Trash2, Users, Phone, Mail, Calendar, Filter, UserPlus, Star, Target } from "lucide-react"
import { AddMemberDialog } from "@/components/add-member-dialog"
import { EditMemberDialog } from "@/components/edit-member-dialog"
import { mockMembers, type Member } from "@/lib/mock-data"

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(mockMembers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const deleteMember = (id: number) => {
    if (!confirm("Are you sure you want to delete this member?")) {
      return
    }

    setMembers(members.filter((m) => m.id !== id))
    toast({
      title: "Success",
      description: "Member deleted successfully",
    })
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      active: "bg-green-100 text-green-800 border-green-200 shadow-sm",
      expired: "bg-red-100 text-red-800 border-red-200 shadow-sm",
      suspended: "bg-yellow-100 text-yellow-800 border-yellow-200 shadow-sm",
    }
    return (
      <Badge className={`${styles[status as keyof typeof styles]} font-medium px-3 py-1`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.phone.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || member.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div
        className={`flex justify-between items-center transition-all duration-1000 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        <div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Members</h1>
              <p className="text-gray-600 text-lg">Manage your gym members</p>
            </div>
          </div>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 hover-glow px-8 py-4 rounded-2xl shadow-xl text-lg"
        >
          <Plus className="h-6 w-6 mr-3" />
          Add Member
        </Button>
      </div>

      {/* Stats Overview */}
      <div
        className={`grid grid-cols-1 md:grid-cols-4 gap-6 transition-all duration-1000 delay-200 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        {[
          {
            label: "Total Members",
            value: members.length,
            color: "text-blue-600",
            bgColor: "bg-blue-500/10",
            icon: Users,
          },
          {
            label: "Active",
            value: members.filter((m) => m.status === "active").length,
            color: "text-green-600",
            bgColor: "bg-green-500/10",
            icon: Target,
          },
          {
            label: "Expired",
            value: members.filter((m) => m.status === "expired").length,
            color: "text-red-600",
            bgColor: "bg-red-500/10",
            icon: Calendar,
          },
          {
            label: "Suspended",
            value: members.filter((m) => m.status === "suspended").length,
            color: "text-yellow-600",
            bgColor: "bg-yellow-500/10",
            icon: Star,
          },
        ].map((stat, index) => (
          <Card key={stat.label} className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl ${stat.bgColor} flex items-center justify-center hover-glow`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card
        className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-1000 delay-400 ${isVisible ? "animate-slide-up opacity-100" : "opacity-0"}`}
      >
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <Input
                  placeholder="Search members by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 rounded-2xl border-0 bg-gray-50/80 focus:bg-white transition-all duration-300 text-lg"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-6 py-4 border-0 bg-gray-50/80 rounded-2xl text-sm font-medium focus:bg-white transition-all duration-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="expired">Expired</option>
                <option value="suspended">Suspended</option>
              </select>
              <Button variant="outline" className="px-6 py-4 rounded-2xl border-0 bg-gray-50/80 hover:bg-white">
                <Filter className="h-5 w-5 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Members Grid */}
      <div className="grid gap-6">
        {filteredMembers.map((member, index) => (
          <Card
            key={member.id}
            className={`hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-700 ${
              isVisible ? "animate-slide-up opacity-100" : "opacity-0"
            }`}
            style={{ animationDelay: `${600 + index * 100}ms` }}
          >
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <Avatar className="h-24 w-24 ring-4 ring-green-100 hover-glow shadow-lg">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                    <AvatarFallback className="bg-gradient-to-br from-green-400 to-green-600 text-white text-2xl font-bold">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{member.name}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <Mail className="h-4 w-4 text-green-600" />
                        </div>
                        <span>{member.email}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Phone className="h-4 w-4 text-blue-600" />
                        </div>
                        <span>{member.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-4">
                  <div className="flex items-center justify-end space-x-2">{getStatusBadge(member.status)}</div>
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center justify-end space-x-2">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span>Expires: {new Date(member.planEndDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8 text-sm text-gray-600">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">Plan:</span>
                      <span className="px-4 py-2 bg-green-100 text-green-800 rounded-xl font-medium">
                        {member.planName}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">Joined:</span>
                      <span>{new Date(member.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingMember(member)}
                      className="px-6 py-3 rounded-xl border-0 bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all duration-300"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteMember(member.id)}
                      className="px-6 py-3 rounded-xl border-0 bg-red-50 text-red-600 hover:bg-red-100 transition-all duration-300"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredMembers.length === 0 && (
        <Card className="hover-lift bg-white/80 backdrop-blur-sm border-0 shadow-xl">
          <CardContent className="p-16 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
              <UserPlus className="h-16 w-16 text-gray-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">No members found</h3>
            <p className="text-gray-600 mb-8 text-xl">
              {searchTerm || statusFilter !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by adding your first member"}
            </p>
            {!searchTerm && statusFilter === "all" && (
              <Button
                onClick={() => setShowAddDialog(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 hover-glow px-10 py-4 rounded-2xl shadow-xl text-lg"
              >
                <Plus className="h-6 w-6 mr-3" />
                Add Your First Member
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <AddMemberDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onSuccess={(newMember) => {
          setMembers([...members, { ...newMember, id: Date.now() }])
          setShowAddDialog(false)
        }}
      />

      {editingMember && (
        <EditMemberDialog
          member={editingMember}
          open={!!editingMember}
          onOpenChange={(open) => !open && setEditingMember(null)}
          onSuccess={(updatedMember) => {
            setMembers(members.map((m) => (m.id === updatedMember.id ? updatedMember : m)))
            setEditingMember(null)
          }}
        />
      )}
    </div>
  )
}
