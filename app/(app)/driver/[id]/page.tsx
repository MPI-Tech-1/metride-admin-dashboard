import { StatusBadge } from "@/components/app/common/status-badge"
import { SectionCard } from "@/components/app/common/section-card"
import { InfoItem } from "@/components/app/common/info-item"
import { cn } from "@/lib/utils"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import getDriver from "@/actions/drivers/getDriver"
import listDriverVehiclePhotos from "@/actions/vehicles/listDriverVehiclePhotos"
import {
  IconCircleX,
  IconUser,
  IconCalendar,
  IconMapPin,
  IconId,
  IconBuildingBank,
  IconCreditCard,
  IconCheck,
  IconClock,
  IconFileDescription,
} from "@tabler/icons-react"
import { format } from "date-fns"
import DriverLayout from "@/components/layouts/driver-layout"
import DriverActions from "@/components/app/driver/driver-actions"
import { DriverSettingsCard } from "@/components/app/driver/driver-settings-card"
import { ReferenceFormCard } from "@/components/app/driver/reference-form-card"
import { VehiclePhotosSection } from "@/components/app/driver/vehicle-photos-section"
import { EditDriverModal } from "@/components/app/driver/edit-driver-modal"
import listCities from "@/actions/settings/listCities"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function Page({ params }: PageProps) {
  const { id } = await params
  const [driver, vehiclePhotos, cities] = await Promise.all([
    getDriver(id),
    listDriverVehiclePhotos({ driverIdentifier: id }).catch(() => ({
      photos: [],
      paginationMeta: null,
    })),
    listCities().catch(() => []),
  ])
  const personal = driver.driverPersonalInformation

  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Drivers",
      href: "/driver",
    },
    {
      title: "Driver Details",
      href: "#",
    },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <DriverLayout
        driverId={id}
        activeTab="overview"
        driver={{
          firstName: driver.firstName,
          lastName: driver.lastName,
          email: driver.email,
          mobileNumber: driver.mobileNumber,
          status: driver.status,
          driverDocument: driver.driverDocument,
        }}
        header={
          <DriverActions
            driverId={driver.identifier}
            initialStatus={driver.status}
          />
        }
      >
        <div className="space-y-6">
          <DriverSettingsCard
            driverId={driver.identifier}
            commissionPercentage={
              driver.driverSettings?.commissionPercentage ?? null
            }
          />
          <SectionCard
            title="Personal information"
            description="Identity and contact details for this driver."
            action={
              <EditDriverModal
                driverId={driver.identifier}
                cities={cities}
                driver={{
                  firstName: driver.firstName,
                  lastName: driver.lastName,
                  email: driver.email,
                  mobileNumber: driver.mobileNumber,
                  cityIdentifier:
                    cities.find((c) => c.identifier === personal?.cityId)
                      ?.identifier ?? "",
                  dateOfBirth: personal?.dateOfBirth
                    ? format(new Date(personal.dateOfBirth), "yyyy-MM-dd")
                    : "",
                  gender: personal?.gender?.toLowerCase() ?? "",
                  homeAddress: personal?.homeAddress ?? "",
                  nationalIdentificationNumber:
                    personal?.nationalIdentificationNumber ?? "",
                }}
              />
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <InfoItem
                label="Date of Birth"
                value={
                  driver.driverPersonalInformation.dateOfBirth
                    ? format(
                        new Date(driver.driverPersonalInformation.dateOfBirth),
                        "PPP"
                      )
                    : "Not Provided"
                }
                icon={<IconCalendar size={16} />}
              />

              <InfoItem
                label="Gender"
                value={
                  driver.driverPersonalInformation.gender || "Not Provided"
                }
                icon={<IconUser size={16} />}
              />

              <InfoItem
                label="NIN"
                value={
                  driver.driverPersonalInformation
                    .nationalIdentificationNumber || "Not Provided"
                }
                icon={<IconId size={16} />}
              />

              <InfoItem
                label="Home Address"
                value={
                  driver.driverPersonalInformation.homeAddress || "Not Provided"
                }
                icon={<IconMapPin size={16} />}
              />
            </div>
          </SectionCard>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <SectionCard
              title="Registration progress"
              description="Onboarding steps the driver has finished."
            >
              <div className="divide-y">
                <ProgressItem
                  label="Account Activated"
                  completed={driver.driverRegistrationStep.hasActivatedAccount}
                />
                <ProgressItem
                  label="Personal Information"
                  completed={
                    driver.driverRegistrationStep.hasProvidedPersonalInformation
                  }
                />
                <ProgressItem
                  label="Vehicle Information"
                  completed={
                    driver.driverRegistrationStep.hasProvidedVehicleInformation
                  }
                />
                <ProgressItem
                  label="Required Documents"
                  completed={
                    driver.driverRegistrationStep.hasProvidedRequiredDocuments
                  }
                />
                <ProgressItem
                  label="Bank Account"
                  completed={
                    driver.driverRegistrationStep.hasProvidedBankAccount
                  }
                />
              </div>
            </SectionCard>

            <SectionCard
              title="Approval history"
              description="Status changes and the reasons given."
            >
              {driver.driverApprovalSteps.length > 0 ? (
                <div className="relative space-y-5">
                  <div className="absolute inset-y-0 left-3 w-px bg-border" />
                  {driver.driverApprovalSteps.map((step) => (
                    <div key={step.identifier} className="relative flex gap-4">
                      {/* status dot */}
                      <div
                        className={cn(
                          "z-10 flex size-6 shrink-0 items-center justify-center rounded-full border bg-card",
                          step.status === "approved"
                            ? "text-success"
                            : step.status === "rejected"
                              ? "text-destructive"
                              : "text-warning"
                        )}
                      >
                        {step.status === "approved" ? (
                          <IconCheck size={14} />
                        ) : step.status === "rejected" ? (
                          <IconCircleX size={14} />
                        ) : (
                          <IconClock size={14} />
                        )}
                      </div>

                      {/* content */}
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-medium capitalize">
                            {step.status}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            • {format(new Date(step.createdAt), "PPp")}
                          </span>
                        </div>

                        {step.performedByAdmin && (
                          <p className="text-xs text-muted-foreground">
                            By {step.performedByAdmin.fullName}
                          </p>
                        )}

                        {step.reason && (
                          <p className="text-sm text-muted-foreground">
                            {step.reason}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No approval steps recorded yet.
                </p>
              )}
            </SectionCard>
            <SectionCard
              title="Bank information"
              description="Where this driver's payouts are sent."
            >
              <div className="space-y-4">
                <InfoItem
                  label="Bank Name"
                  value={driver.driverBankAccount?.bank?.name || "Not Provided"}
                  icon={<IconBuildingBank size={16} />}
                />

                <InfoItem
                  label="Account Number"
                  value={
                    driver.driverBankAccount?.accountNumber || "Not Provided"
                  }
                  icon={<IconCreditCard size={16} />}
                />

                <InfoItem
                  label="Account Name"
                  value={
                    driver.driverBankAccount?.accountName || "Not Provided"
                  }
                  icon={<IconUser size={16} />}
                />
              </div>
            </SectionCard>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <DocumentCard
              title="Passport Photograph"
              url={driver.driverDocument.passportPhotographUrl}
            />
            <DocumentCard
              title="Driver's License"
              url={driver.driverDocument.driverLicenceUrl}
            />
            <DocumentCard
              title="Vehicle Papers"
              url={driver.driverDocument.vehiclePaperUrl}
            />
            <DocumentCard
              title="Vehicle Photo"
              url={driver.driverDocument.vehiclePhotoUrl}
            />
          </div>

          <VehiclePhotosSection
            driverId={driver.identifier}
            initialPhotos={vehiclePhotos.photos}
          />

          <ReferenceFormCard
            driverId={driver.identifier}
            initialUrl={driver.driverDocument.referencePhotoUrl ?? null}
          />
        </div>
      </DriverLayout>
    </AppLayout>
  )
}

function ProgressItem({
  label,
  completed,
}: {
  label: string
  completed: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
      <span className="text-sm">{label}</span>
      <StatusBadge status={completed ? "completed" : "pending"} />
    </div>
  )
}

function DocumentCard({ title, url }: { title: string; url: string | null }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <div className="relative aspect-[4/3] bg-muted">
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer">
            <img
              src={url}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </a>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <IconFileDescription size={28} stroke={1} />
            <span className="text-xs">No document</span>
          </div>
        )}
      </div>

      <div className="p-3 text-center">
        <p className="truncate text-sm font-medium">{title}</p>
      </div>
    </div>
  )
}
