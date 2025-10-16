import { Button } from "@/components/buttons";
import { Input } from "@/components/input";

export function SignupForm() {
  return (
    <form className="flex items-center justify-center h-screen">
      <div className="flex flex-col gap-4 p-6 border-2 border-gray-800 rounded-lg w-full max-w-[500px]">
        <h1 className="text-2xl font-medium font-sans flex flex-row items-center gap-2">
          <span className="text-white">NextJS</span>
          <span className="text-gray-400">Signup</span>
        </h1>

        <Input
          name="fullname"
          label="Fullname"
          placeholder="John Doe"
        />

        <Input
          name="email"
          label="Email"
          placeholder="johndoe@example.com"
        />

        <Input
          name="cellphone"
          label="Cellphone"
          placeholder="(11) 99999-9999"
        />

        <footer className="mt-4 w-full">
          <Button type="submit" isLoading={false}>
            Submit
          </Button>
        </footer>
      </div>
    </form>
  )
}