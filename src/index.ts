
async function shutdown(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log('shut down');
}

async function shutdown_wrapper_await(): Promise<void> {
  console.log('enter shutdown_wrapper_await');
  await shutdown();
  console.log('exit shutdown_wrapper_await');
}

async function shutdown_wrapper_no_await(): Promise<void> {
  console.log('enter shutdown_wrapper_no_await');
  shutdown();
  console.log('exit shutdown_wrapper_no_await');
}

async function main(): Promise<void> {
  console.log('enter main');
  await shutdown_wrapper_await();
  console.log('--------------------------------');
  await shutdown_wrapper_no_await();
  console.log("after call shutdown_wrapper_no_await");
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log("after wait in main");
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});