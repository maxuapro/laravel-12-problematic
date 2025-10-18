import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useRef } from 'react';

type CreateTaskForm = {
    name?: string;
};

export default function Edit({ task }: any) {
    const taskName = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing } = useForm<
        Required<CreateTaskForm>
    >({
        name: task.name,
    });

    const createTask: FormEventHandler = (e) => {
        e.preventDefault();

        put(`/tasks/${task.id}`, {
            //* here the forceFormData: true says to treat request as COMMON FORM which does not have PUT or PATCH
            //* or DELETE methods.. that's why we do not need forceFormData here at all, or can set it to false..
            forceFormData: false,
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
            onError: (errors) => {
                if (errors.name) {
                    reset('name');
                    taskName.current?.focus();
                }
            },
        });
    };

    return (
        <AppLayout>
            <Head title="Create Task" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <form onSubmit={createTask} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Task name</Label>
                        <Input
                            id="name"
                            name="name"
                            ref={taskName}
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1 block w-full"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button disabled={processing}>Save</Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
