export default class AppError extends Error{
  constructor(public message: string, public code: number){
    super(message);
    console.log(`Error (${code}): ${message}`);
  }
}