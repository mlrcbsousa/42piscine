#include "../driver.h"

int	ft_fibonacci(int index);

int	main(int argc, char **argv)
{
	INPUTS("-1", "0", "1", "2", "3", "10", "20");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		printf("fib(%d) = %d\n", n, ft_fibonacci(n));
	}
	return (0);
}
