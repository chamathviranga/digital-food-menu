import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header="PROFILE SETTINGS"
        >
            <Head title="Profile" />

            <div className="max-w-3xl mx-auto space-y-6">
                <div className="bg-[#1E1E1E] border border-[#2C2C2C] p-6 md:p-8 rounded-none shadow-2xl">
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        className="max-w-xl"
                    />
                </div>

                <div className="bg-[#1E1E1E] border border-[#2C2C2C] p-6 md:p-8 rounded-none shadow-2xl">
                    <UpdatePasswordForm className="max-w-xl" />
                </div>

                <div className="bg-[#1E1E1E] border border-[#2C2C2C] p-6 md:p-8 rounded-none shadow-2xl border-red-500/20">
                    <DeleteUserForm className="max-w-xl" />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
