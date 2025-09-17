import UserProfile from "@/app/_components/Views/_UserProfileView"
import "@/app/_components/Views/_UserProfileView.css"
import { MailSVG, UserSVG } from "../_components/Elements/SVG/Icons";
import { Session, getServerSession } from "next-auth";
import authOptions from "../_utils/AuthOptions";
import { headers } from "next/headers";


export default async function UserProfilePage() {

    const session = (await getServerSession(authOptions)) as Session & {
        user: { role: string, username: string };
    };



    const url = process.env.NEXTAUTH_URL + "/api/payment/get-customer-payment-methods";

    const response = await fetch(url, {
        headers: headers()
    });


    const responseJson = await response.json()


    const paymentMethods = responseJson.paymentMethods
    const defaultPaymentMethodId = responseJson.defaultPaymentMethodId


    const userEmail = session.user.email
    const username = session.user.username


    return (
        <div>
            <div className="user-profiler-container">
                <div className="profile-card-container">
                    <h1>Profile</h1>
                    <div className="profile-sections-container">
                        <div className="profile-section">
                            <h2 style={{ marginBottom: "10px" }}>Account information</h2>
                            <div style={{ display: "flex", gap: "10px", alignItems: "end" }}>
                                <MailSVG sizeMultiplier={0.025} color="black" />
                                <p>{userEmail}</p>
                            </div>
                            <div style={{ display: "flex", gap: "10px", alignItems: "end" }}>
                                <UserSVG sizeMultiplier={0.025} color="black" />
                                <p>{username}</p>
                            </div>
                        </div>
                        <UserProfile serverPaymentMethods={paymentMethods} serverDefaultPaymentMethodId={defaultPaymentMethodId} />
                    </div>

                </div>
            </div>
        </div>
    )
}