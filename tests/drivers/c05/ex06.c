#include "../driver.h"

int	ft_is_prime(int nb);

int	main(int argc, char **argv)
{
	INPUTS("-7", "0", "1", "2", "3", "4", "17", "561", "7919", "2147483629", "2147483647");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		printf("is_prime(%d) = %d\n", n, ft_is_prime(n));
	}
	return (0);
}
