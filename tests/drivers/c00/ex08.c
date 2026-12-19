#include "../driver.h"

void	ft_print_combn(int n);

int	main(int argc, char **argv)
{
	INPUTS("1", "2", "9");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		if (n < 1 || n > 9)
		{
			printf("n = %d is out of range (1 to 9)\n", n);
			continue ;
		}
		printf("n = %d: ", n);
		ft_print_combn(n);
		printf("\n");
	}
	return (0);
}
