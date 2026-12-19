#include "../driver.h"

int	ft_recursive_factorial(int nb);

int	main(int argc, char **argv)
{
	INPUTS("-1", "0", "1", "5", "10", "12");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		printf("%d! = %d\n", n, ft_recursive_factorial(n));
	}
	return (0);
}
