import { Wrapper } from "@/src/components/certificates/wrapper"
import { ICertType } from "@/src/models/cert-type-model"
import { getApi } from "@/src/utils/server-api"

export default async function CertificatePage() {
    const certTypes = await getApi<ICertType[]>(`/api/classificators/certificates`)
    return (
        <div className="grid grid-flow-row gap-4">
            <h1 className="font-bold text-xl">Certificates</h1>
            <Wrapper certTypes={certTypes ?? []} />
        </div>
    )
}
